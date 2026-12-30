@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul
set "UVR6_PACKAGE=%~dp0"
set "UVR6_TARGET=%LOCALAPPDATA%\Programs\Ultimate Vocal Remover 6"
if not exist "%UVR6_TARGET%\UVR.exe" set "UVR6_TARGET=%USERPROFILE%\AppData\Local\Programs\Ultimate Vocal Remover 6"
if not "%~1"=="" set "UVR6_TARGET=%~f1"
set "UVR6_ACTION=install"
if /I "%~2"=="remove" set "UVR6_ACTION=remove"
echo UVR 6.0.1  繁體中文語言包
echo.
powershell.exe -NoLogo -NoProfile -NonInteractive -Command ^
  "$ErrorActionPreference='Stop'; try {" ^
  " $app=Get-Item -LiteralPath $env:UVR6_TARGET; $src=$env:UVR6_PACKAGE;" ^
  " if (!$app.PSIsContainer -or !(Test-Path -LiteralPath (Join-Path $app.FullName 'UVR.exe') -PathType Leaf)) {throw '請選擇包含 UVR.exe 的安裝資料夾。'};" ^
  " if (Get-Process -Name UVR,UVR_CLI -ErrorAction SilentlyContinue) {throw '請先正常關閉 UVR 和 UVR_CLI，再試一次。'};" ^
  " $dir=Get-Item -LiteralPath (Join-Path $app.FullName 'uvr6\ui\translations');" ^
  " if (!$dir.PSIsContainer -or ($dir.Attributes -band [IO.FileAttributes]::ReparsePoint)) {throw '請檢查語言資料夾。'};" ^
  " $zh=Join-Path $dir.FullName 'uvr6_zh.qm'; $qt=Join-Path $dir.FullName 'qtbase_zh.qm';" ^
  " $pack=Join-Path $src 'uvr6_zh.qm'; $base=Join-Path $app.FullName 'PySide6\translations\qtbase_zh_TW.qm';" ^
  " $expected=(Get-Content -LiteralPath (Join-Path $src 'uvr6_zh.sha256') -Raw).Trim();" ^
  " function FileHash([string]$file) { $sha=[Security.Cryptography.SHA256]::Create(); try {[BitConverter]::ToString($sha.ComputeHash([IO.File]::ReadAllBytes($file))).Replace('-','')} finally {$sha.Dispose()} };" ^
  " if ((FileHash $pack) -ne $expected) {throw '語言包校驗失敗，請重新解壓完整壓縮包。'};" ^
  " $baseHash=FileHash $base; $hasZh=Test-Path -LiteralPath $zh; $hasQt=Test-Path -LiteralPath $qt;" ^
  " if (($hasZh -and (FileHash $zh) -ne $expected) -or ($hasQt -and (FileHash $qt) -ne $baseHash)) {throw '檢測到不同版本的中文檔案，已停止，未覆蓋或刪除。'};" ^
  " Write-Host $dir.FullName;" ^
  " if ($env:UVR6_ACTION -eq 'remove') {" ^
  "   if (!$hasZh) {Write-Host '未找到本語言包，未刪除任何檔案。';exit 0};" ^
  "   if ($hasQt) {Remove-Item -LiteralPath $qt}; Remove-Item -LiteralPath $zh; Write-Host '已解除安裝中文語言包。';exit 0" ^
  " };" ^
  " if ((FileHash (Join-Path $dir.FullName 'uvr6_template.ts')) -ne '3f87b3ec28407aec0eb9feb5c9370fcdcf1856d723d5e95d187e2a56020926e1') {throw 'UVR 語言模板版本不匹配，未安裝。'};" ^
  " if ($hasZh -and $hasQt) {Write-Host '已安裝相同的語言包。';exit 0};" ^
  " if ($hasZh -or $hasQt) {throw '目錄中已有單一中文檔案，請先核對並備份。'};" ^
  " $madeQt=$false; $madeZh=$false; try {" ^
  "   [IO.File]::Copy($base,$qt,$false); $madeQt=$true; [IO.File]::Copy($pack,$zh,$false); $madeZh=$true;" ^
  "   if ((FileHash $qt) -ne $baseHash -or (FileHash $zh) -ne $expected) {throw '複製後校驗失敗。'}" ^
  " } catch {if ($madeZh) {Remove-Item -LiteralPath $zh}; if ($madeQt) {Remove-Item -LiteralPath $qt}; throw};" ^
  " Write-Host '安裝完成。重新開啟 UVR 即可。若仍為英文，請按 Ctrl + 逗號，在 General 的 Language 中選擇中文。'" ^
  "} catch {Write-Host $_.Exception.Message -ForegroundColor Red; exit 1}"
set "UVR6_RESULT=%ERRORLEVEL%"
echo.
if /I not "%~3"=="quiet" pause
exit /b %UVR6_RESULT%
