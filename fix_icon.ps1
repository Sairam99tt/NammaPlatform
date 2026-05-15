$source = "C:\Users\Dhaiwik\.gemini\antigravity\brain\ebd8dd98-f019-4c01-a2ab-2db14090fded\namma_platform_icon_1778824349881.png"
$dest = "D:\Namma-Platform\assets\images\appicon.png"

if (Test-Path $source) {
    Copy-Item -Path $source -Destination $dest -Force
    Write-Host "Success: App icon copied to $dest"
} else {
    Write-Host "Error: Source image not found at $source"
}
