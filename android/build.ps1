$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
$root = Split-Path $PSScriptRoot -Parent
$tools = Join-Path $root '.android-tools'
if ($env:NCC_TOOLCHAIN) { $tools = $env:NCC_TOOLCHAIN }
$env:JAVA_HOME = (Get-ChildItem $tools -Directory -Filter 'jdk-*' | Select-Object -First 1).FullName
$sdk = Join-Path $tools 'sdk'
$build = Join-Path $sdk 'build-tools/35.0.0'
$platform = Join-Path $sdk 'platforms/android-35/android.jar'
$work = Join-Path $root '.android-build'
$classes = Join-Path $work 'classes'
$assets = Join-Path $work 'assets'
$resources = Join-Path $work 'resources.zip'
$unsigned = Join-Path $work 'unsigned.apk'
$aligned = Join-Path $work 'aligned.apk'
$apk = Join-Path $root 'NCC-Demo-debug.apk'
$key = Join-Path $work 'ncc-demo-debug.keystore'
New-Item -ItemType Directory -Force $classes,$assets | Out-Null

# Keep the Android package in sync with the local web prototype.
$files = 'collection.html','collection.js',
    'Electrolize-Regular.ttf','Electrolize-LICENSE.txt','credits.txt'
Copy-Item -LiteralPath ($files | ForEach-Object { Join-Path $root $_ }) -Destination $assets

& "$env:JAVA_HOME/bin/javac.exe" --release 11 -classpath $platform -d $classes "$PSScriptRoot/src/MainActivity.java"
& "$env:JAVA_HOME/bin/jar.exe" --create --file "$work/classes.jar" -C $classes .
& "$build/d8.bat" --release --min-api 30 --lib $platform --output $work "$work/classes.jar"
& "$build/aapt2.exe" compile --dir "$PSScriptRoot/res" -o $resources
& "$build/aapt2.exe" link -I $platform --manifest "$PSScriptRoot/AndroidManifest.xml" -A $assets -o $unsigned $resources
& "$env:JAVA_HOME/bin/jar.exe" --update --file $unsigned -C $work classes.dex
& "$build/zipalign.exe" -f 4 $unsigned $aligned

if (!(Test-Path -LiteralPath $key)) {
    & "$env:JAVA_HOME/bin/keytool.exe" -genkeypair -keystore $key -storepass android -keypass android `
        -alias androiddebugkey -dname 'CN=NCC Debug' -keyalg RSA -keysize 2048 -validity 10000
}
& "$build/apksigner.bat" sign --ks $key --ks-key-alias androiddebugkey --ks-pass pass:android --out $apk $aligned
& "$build/apksigner.bat" verify --verbose $apk
& "$build/aapt2.exe" dump badging $apk | Select-String '^(package|sdkVersion|targetSdkVersion|launchable-activity|application-icon)'
Get-Item -LiteralPath $apk | Select-Object FullName,Length
