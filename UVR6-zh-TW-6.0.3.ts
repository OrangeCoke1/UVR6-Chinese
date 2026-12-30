<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="zh_TW">
  <context>
    <name>UVR</name>
    <message>
      <source>

New update found: {version}

Press Check for Updates at the bottom of the General page in the Settings Guide to get it.</source>
      <translation>

發現新版本：{version}

點選「設定指南」中「一般」頁面底部的「檢查更新」即可獲取。</translation>
    </message>
    <message>
      <source>

Process stopped by user.</source>
      <translation>

使用者已停止處理。</translation>
    </message>
    <message>
      <source>

Would you like to open the Error Log to see the full details?
</source>
      <translation>

要開啟錯誤日誌檢視詳情嗎？
</translation>
    </message>
    <message>
      <source>
Are you sure you want to continue?</source>
      <translation>
確定繼續嗎？</translation>
    </message>
    <message>
      <source>
Process complete
</source>
      <translation>
處理完成
</translation>
    </message>
    <message>
      <source>  Skipped, {line}
</source>
      <translation>  已跳過，{line}
</translation>
    </message>
    <message>
      <source> (resumed)</source>
      <translation> （已恢復）</translation>
    </message>
    <message>
      <source> De-mudding Instrumental stem...</source>
      <translation> 正在清理伴奏中的渾濁聲…</translation>
    </message>
    <message>
      <source> Deverbing...</source>
      <translation> 正在去混響…</translation>
    </message>
    <message>
      <source> Done!
</source>
      <translation> 完成！
</translation>
    </message>
    <message>
      <source> Model cache loaded.
</source>
      <translation> 已載入模型快取。
</translation>
    </message>
    <message>
      <source> Processing the left and right channels separately...</source>
      <translation> 正在分別處理左右聲道...</translation>
    </message>
    <message>
      <source> TTA: 2 passes...</source>
      <translation> 測試時增強（TTA）需處理兩遍…</translation>
    </message>
    <message>
      <source> The file is a training checkpoint: its optimizer objects are left out.</source>
      <translation> 這是訓練檢查點，已忽略最佳化器物件。</translation>
    </message>
    <message>
      <source> and </source>
      <translation> 和 </translation>
    </message>
    <message>
      <source> bar</source>
      <translation> 小節</translation>
    </message>
    <message>
      <source> bars</source>
      <translation> 小節</translation>
    </message>
    <message>
      <source> is a model UVR does not recognize yet.

Would you like to enter its settings now? UVR needs them to run the model correctly, and it will remember them for next time.</source>
      <translation> 是 UVR 尚未識別的模型。

現在填寫執行所需的引數嗎？UVR 會儲存這些設定。</translation>
    </message>
    <message>
      <source> semitone</source>
      <translation> 半音</translation>
    </message>
    <message>
      <source> semitones</source>
      <translation> 半音</translation>
    </message>
    <message>
      <source>"{alias}" is already the name of another model.</source>
      <translation>其他模型已使用名稱「{alias}」。</translation>
    </message>
    <message>
      <source>"{model_name}" is now shown as "{alias}".</source>
      <translation>「{model_name}」現顯示為「{alias}」。</translation>
    </message>
    <message>
      <source>"{name}" already exists in the model folder.</source>
      <translation>模型資料夾中已有「{name}」。</translation>
    </message>
    <message>
      <source>"{name}" is already there and identical, it is used as it is.</source>
      <translation>已有相同的「{name}」，將直接使用。</translation>
    </message>
    <message>
      <source>"{name}" is missing or corrupted.</source>
      <translation>「{name}」缺失或已損壞。</translation>
    </message>
    <message>
      <source>(Leave this setting as is if you are unsure.)</source>
      <translation>（不確定時請保留原設定。）</translation>
    </message>
    <message>
      <source>(limiter {0:.1f} dB)</source>
      <translation>（限幅 {0:.1f} dB）</translation>
    </message>
    <message>
      <source>(not available)</source>
      <translation>（不可用）</translation>
    </message>
    <message>
      <source>(the mix passed full scale by {0:+.1f} dB: clipped, the limiter was off)</source>
      <translation>（混音超出滿刻度 {0:+.1f} dB，限幅器已關閉，發生削波）</translation>
    </message>
    <message>
      <source>(the mix passed full scale by {0:+.1f} dB: encoded without clipping, the playback level depends on the player)</source>
      <translation>（混音超出滿刻度 {0:+.1f} dB，編碼未削波，播放音量取決於播放器）</translation>
    </message>
    <message>
      <source>(the mix passed full scale by {0:+.1f} dB: kept, because a float WAV can store it)</source>
      <translation>（混音超出滿刻度 {0:+.1f} dB，已由浮點 WAV 保留）</translation>
    </message>
    <message>
      <source>(written to {path})</source>
      <translation>（已寫入 {path}）</translation>
    </message>
    <message>
      <source>+ 1 remix track</source>
      <translation>+ 1 條混音軌</translation>
    </message>
    <message>
      <source>+ no remix tracks yet</source>
      <translation>+ 尚無混音軌</translation>
    </message>
    <message>
      <source>+ {count} remix tracks</source>
      <translation>+ {count} 條混音軌</translation>
    </message>
    <message>
      <source>- Automatic: the default. Runs both methods below and keeps the clearer answer. Right for almost everything.
- Cross Correlation: compares the two tracks directly at every possible shift.
- Phase Correlation: a sharper version of the same comparison.
- Off: treats the tracks as already in time. No timing is corrected at all, including drift and local timing. Volume and EQ matching still apply, and Polarity only flips Track B when it is set to Inverted.</source>
      <translation>自動（預設）會比較兩種方法並選擇結果更明確的一種。互相關通過比較兩軌波形來定位時間差。</translation>
    </message>
    <message>
      <source>- Chunked: the default. The file is processed in 15 second pieces that overlap by 2 seconds, and the pieces fade into each other where they meet. Use it for anything longer than a short clip.
- Whole file: the whole file in one pass. Memory use and time grow quickly with length, so a whole song won't fit on a graphics card.
Note: The two modes sound slightly different where the pieces join and in overall level.</source>
      <translation>預設按 15 秒分塊，相鄰塊重疊 2 秒並交叉淡化。</translation>
    </message>
    <message>
      <source>- Chunked: the default. The track is processed in 3 second pieces, each overlapping the one before by three quarters. UVR matches the two voices of each piece to the piece before, so a singer doesn't jump from Voice 1 to Voice 2 partway through. Memory use stays low, whatever the length of the track.
- Whole file: the way the model's authors run it. The whole track is processed in one go, so a long track can run out of memory.
Note: The two modes give slightly different results. If you are unsure, start with Chunked. On a short track you can try Whole file to compare.</source>
      <translation>預設每塊 3 秒，塊間重疊 75%，並匹配兩路人聲。</translation>
    </message>
    <message>
      <source>- Compound: the default, good for most music.
- Percussive: listens for hits, as older Rubber Band versions did. Can suit drums.
- Soft: listens more gently, which can suit piano and soft music.
Note: Finer doesn't use this setting, and a Crispness other than 5 sets it itself.</source>
      <translation>複合模式適合多數音樂，打擊模式適合鼓聲，柔和模式適合起音平緩的聲音。</translation>
    </message>
    <message>
      <source>- Copy: the default and the safer choice. Your file stays where it was, and UVR keeps its own copy.
- Move: puts the model in UVR and deletes your original only after the installed copy has loaded successfully. If the model fails its check, you never lose the file.</source>
      <translation>預設複製並保留原檔案。選擇移動會在安裝後刪除原檔案。</translation>
    </message>
    <message>
      <source>- Default: UVR chooses the card.
- A named card: UVR uses that card. This works for NVIDIA (CUDA) cards and DirectML cards.
The Detected GPUs line under GPU Safe Mode shows which cards were found. UVR uses the processor (CPU) instead when GPU Conversion is off or no supported card was found.</source>
      <translation>預設由 UVR 選擇顯示卡。也可指定 NVIDIA（CUDA）或 DirectML 顯示卡。</translation>
    </message>
    <message>
      <source>- Details: choose a model to see its file name, type and UID, set its alias, or edit its settings.
- Delete Models: tick one model or many, then delete them in one go.</source>
      <translation>- 詳情：選擇一個模型，檢視它的檔名、型別和 UID，設定別名，或者編輯它的設定。
- 刪除模型：勾選一個或多個模型，然後一次性刪除。</translation>
    </message>
    <message>
      <source>- Main Vocals Only: the default. The vocal stem from the main model.
- Lead Vocals Only: the lead vocals from the vocal splitter.
- Backing Vocals Only: the backing vocals from the vocal splitter.
- All Vocal Types: all three.
Note: The lead and backing choices need Enable Vocal Split Mode turned on, since the vocal splitter is what makes those files. This setting matters only when De-reverb Vocals is on.</source>
      <translation>可只儲存主模型人聲（預設）、主唱或和聲。</translation>
    </message>
    <message>
      <source>- Mute (M): this song is left out of the next remix, without taking it out of the list.
- Solo (S): only the soloed remix tracks are used. Solo more than one to use those together.
A song that is left out is dimmed, and its row says so.
Note: The M and S buttons show on a remix track's row while Fine Tuning is open.</source>
      <translation>靜音（M）會暫時排除這首歌。獨奏（S）會只使用選中獨奏的混音軌。</translation>
    </message>
    <message>
      <source>- None: the default. The output is left as the model made it.
- Standard: the model runs a second time on a copy of the song with its polarity flipped (the waveform turned upside down), and the two results are averaged. This cancels the model's own noise and takes twice as long.
- Denoise Model: Standard, followed by the UVR-DeNoise-Lite cleanup model. If that model isn't installed, it works like Standard.
Please Note: These choices are for the original MDX-Net models. For an MDX23C or Roformer model that makes Vocals and Instrumental, only Denoise Model has an effect.</source>
      <translation>預設不處理。標準模式會對反相後的副本再次執行模型，合併結果。</translation>
    </message>
    <message>
      <source>- On: after the main model, the Vocal Splitter Model runs on the vocal stem and writes the lead vocals and the backing vocals. This adds one model run.
- Off: the default. Only the main model's stems are written.
A model must be chosen in Vocal Splitter Model for this to work, and it does not run in Ensemble Mode, where several models are run and combined. The check box is labeled Enable Vocal Split Mode.</source>
      <translation>開啟後用人聲拆分模型進一步分離主唱和和聲，需額外執行模型。</translation>
    </message>
    <message>
      <source>- On: every secondary model chosen in this group runs along with the main model, and its result is blended in according to its Scale.
- Off: the default. Your choices are kept, but nothing extra runs.
Only the group that matches the main model's type is used: VR Architecture, MDX-Net or Demucs.</source>
      <translation>開啟後各輔助模型的結果按比例混入主模型結果。</translation>
    </message>
    <message>
      <source>- On: the Pre-process Model runs first, and the main model takes its instrument stems from that instrumental, with less vocal bleed, meaning fewer traces of the vocals in those stems.
- Off: the default. The main model runs on the song itself.
A model must be chosen in Pre-process Model, on the same page, for this to have an effect. The guide of Pre-process Model lists the models it works with.</source>
      <translation>開啟後先去人聲，主模型再從更乾淨的伴奏中分離樂器。</translation>
    </message>
    <message>
      <source>- On: the default.
- Off: can sound a bit more natural on some sounds, and more phasey on others.
Note: Finer doesn't use this setting, and a Crispness other than 5 sets it itself.</source>
      <translation>預設開啟。關閉後部分聲音更自然，也可能產生相位感。精細模式忽略此項。</translation>
    </message>
    <message>
      <source>- On: the default. After the time difference is found in whole samples, the leftover fraction of a sample is measured and Track B is moved by that much too. How precisely that is done is set by Interpolation.
- Off: Track B is moved by whole samples only, so this step doesn't recalculate any of its samples. The cancellation is usually less complete.</source>
      <translation>預設開啟。先按整取樣點對齊，再微調 B 軌的不足一個取樣點的偏差。</translation>
    </message>
    <message>
      <source>- On: the default. Demucs cuts the song into segments and works on one at a time. See Segment for how long each piece is.
- Off: Demucs v1, v2 and v3 models take the whole song at once, which needs much more memory.
Please Note: Demucs v4 models always work in segments, whatever this switch says. The Conservative Memory profile turns Split Mode on.</source>
      <translation>預設分段執行 Demucs。每段長度由「分段長度」控制。</translation>
    </message>
    <message>
      <source>- On: the default. Each model's stems are saved too, in a subfolder of the output folder named after the ensemble.
- Off: only the merged stems are kept.
Use it to judge which models earn their place in the ensemble, or to merge the files again later with the Manual Ensemble tool.</source>
      <translation>預設還會在以整合方案命名的子資料夾中儲存各模型的分軌。關閉後只儲存合併結果。</translation>
    </message>
    <message>
      <source>- On: the default. The attacks stay sharp.
- Off: smoother, with softer attacks. Can suit pads, strings and voice.
- Band-limited: keeps the attacks sharp only in the very low and very high frequencies.
Note: Finer doesn't use this setting, and a Crispness other than 5 sets it itself.</source>
      <translation>預設保留清晰的起音。關閉可柔化起音，適合鋪底音色、絃樂和人聲。限頻模式只在部分頻段保留起音。</translation>
    </message>
    <message>
      <source>- On: the default. The result comes out at the level of the input, the way UVR has always done it.
- Off: when the result would clip, Rubber Band starts over at a lower level. A loud file comes out quieter, each channel can be turned down by a different amount, and the run can take twice as long.
Note: Only Time Stretch and Change Pitch use it. Key &amp; Tempo Match and AutoMashup never clip, so they don't need it.</source>
      <translation>預設保持輸入電平。關閉後 Rubber Band 可在可能削波時降低電平。</translation>
    </message>
    <message>
      <source>- Read directly: WAV, FLAC, OGG, AIFF (files ending in .aiff or .aif) and MP3.
- With FFmpeg (a free program that reads many audio and video formats) installed: every other format it can decode, such as M4A, AAC, WMA, OPUS, MP4, MKV and WEBM.
- More than two channels: UVR works in stereo. A file read directly keeps its first two channels. A file read through FFmpeg is mixed down to stereo.</source>
      <translation>可直接讀取 WAV、FLAC、OGG、AIFF 和 MP3。安裝 FFmpeg 後可讀取更多音影片格式。</translation>
    </message>
    <message>
      <source>- Recommended: the best and newest models come first, picked from the community's model guide. The older VR, MDX-Net and Demucs models come last. This is the order UVR starts with.
- Catalog order: the order the model list is published in.
- Name: the whole list in alphabetical order.
- Network: groups the models by architecture (the type of network a model is built on), in the same order the model lists use. Inside each group the names are alphabetical.
- Model Type: groups the models by what they produce, such as Vocals, Instrumental or Multi-Stem, in alphabetical order.
- Use Case: groups the models by the job they were made for, in the same order as the Use Case filter.
- Maintainer: groups the models by where their files are published, in alphabetical order.
- License: groups the models by their license, in alphabetical order.
- Status: puts the models you can download first, then the ones you already have, then the ones that can't be downloaded.
Please Note:
- Models with nothing recorded for the chosen order come last.
- Models that sort the same keep the order they had.
- Clicking a column header also sorts the table, and clicking it again reverses the order. Choosing an order here replaces the order you set with a header.
- The order applies to whatever is left in the table after Model Family, Use Case and Search.</source>
      <translation>- 推薦：最好、最新的模型排在最前面，依據社群的模型指南挑選。較舊的 VR、MDX-Net 和 Demucs 模型排在最後。UVR 一開始用的就是這個順序。
- 目錄順序：模型列表釋出時的順序。
- 名稱：整個列表按字母順序排列。
- 網路：按架構（模型所基於的網路型別）分組，順序與各個模型列表相同。每組內的名稱按字母順序排列。
- 模型型別：按模型輸出的內容分組，例如人聲、伴奏或多分軌，按字母順序排列。
- 用途：按模型的設計用途分組，順序與「用途」篩選器相同。
- 維護者：按模型檔案的釋出位置分組，按字母順序排列。
- 許可證：按許可證分組，按字母順序排列。
- 狀態：先列出可以下載的模型，然後是你已經有的，最後是無法下載的。
請注意：
- 沒有記錄所選排序資訊的模型排在最後。
- 排序結果相同的模型保持原來的順序。
- 點選列標題也能給表格排序，再點一次則反轉順序。在這裡選擇排序方式，會替換你用列標題設定的順序。
- 排序只作用於經過「模型系列」、「用途」和「搜尋」篩選後留在表格中的模型。</translation>
    </message>
    <message>
      <source>- Screen readers: NVDA, Narrator, JAWS and VoiceOver read each control's name, state and value. A control's Help Hint is read as its description, in your language.
- Keyboard: Tab moves through the window in reading order, Enter presses the selected button and Escape closes a window. The Keyboard Shortcuts entry lists every key.
- Options: the Accessibility section of the General page holds Reduce motion, Announce progress to screen readers, High contrast outlines and the Keyboard Shortcuts list.
- Text Size: on the same page, makes the whole window up to one and a half times larger.
- Contrast: in every theme, the text and the focus frame stay clearly readable against the page.</source>
      <translation>NVDA、講述人、JAWS 和 VoiceOver 可讀出控制元件名稱、狀態、值和幫助提示。</translation>
    </message>
    <message>
      <source>- Silence from an MDX23C, Roformer, SCNet or Bandit model: turn Inference Mode off on the Roformer &amp; MDX23C page. Some graphics cards don't support it.
- Silence or wrong output with DirectML: turn Use DirectML off, or turn GPU Conversion off in Run Options.
- Hiss from an original MDX-Net model: use Denoise Output on the MDX-Net page.
- Silence or noise from a model you installed yourself: the settings you gave UVR for it were probably wrong. See Unrecognized Models.</source>
      <translation>若 MDX23C、Roformer、SCNet 或 Bandit 輸出靜音，請嘗試在「Roformer 與 MDX23C」頁關閉推理模式。</translation>
    </message>
    <message>
      <source>- Standard: the default.
- Long: smoother for slow, sustained sound, but attacks get softer. Faster only.
- Short: sharper attacks, may be good for drums. With Finer, Short is a quick draft mode.</source>
      <translation>標準為預設值。長視窗適合緩慢的持續音，起音偏柔，僅快速模式可用。短視窗的起音更清晰。</translation>
    </message>
    <message>
      <source>- Use Input Folder: saves each song's results in the same folder as that song. It's the same setting as Save to Input Path on the General page of the Settings Guide. Choosing an output folder yourself turns it off.
- Save Current Output Path as Default: remembers the current folder so you can come back to it.
- Restore Default Output Path: goes back to the folder you saved, or to UVR's own default folder if you never saved one.
- Open Output Folder: opens the folder in your file manager.
- Copy Path, Paste Path and Clear Path: copy the folder's path, paste a path you copied elsewhere, or empty the row.</source>
      <translation>使用輸入資料夾會把結果儲存在各自原始檔旁，與一般頁的「儲存到輸入路徑」相同。</translation>
    </message>
    <message>
      <source>- WAV: uncompressed audio, saved at the WAV Type (bit depth) chosen on the General page.
- FLAC: the same audio, made smaller without losing anything, at the FLAC Compression Level.
- MP3: made much smaller by dropping some detail, at the MP3 Bitrate. It needs FFmpeg, a free audio converter that comes with UVR on Windows.
Choose WAV or FLAC for anything you'll edit or process again, and MP3 for sharing or saving space.
Please Note: Without FFmpeg, an MP3 result is saved as WAV instead, and the console tells you.</source>
      <translation>WAV 不壓縮，位深在一般頁設定。FLAC 無失真壓縮，MP3 有失真壓縮。</translation>
    </message>
    <message>
      <source>- Without FFmpeg: WAV, FLAC, OGG, AIFF and MP3 files still open, and WAV and FLAC files can still be saved.
- With FFmpeg: every other input format opens too, and MP3 output works.
- If you choose MP3 and FFmpeg is missing, the file is saved as a WAV instead, and the console tells you.
See FFmpeg under Resources for an installation guide, then restart UVR.</source>
      <translation>沒有 FFmpeg 也能開啟 WAV、FLAC、OGG、AIFF、MP3，儲存 WAV、FLAC。其他格式需 FFmpeg。</translation>
    </message>
    <message>
      <source>1 matching entry for "{0}"</source>
      <translation>找到 1 項與「{0}」匹配的結果</translation>
    </message>
    <message>
      <source>1 model installed.</source>
      <translation>已安裝 1 個模型。</translation>
    </message>
    <message>
      <source>1 model selected, {0}.</source>
      <translation>已選擇 1 個模型，{0}。</translation>
    </message>
    <message>
      <source>1 model selected.</source>
      <translation>已選擇 1 個模型。</translation>
    </message>
    <message>
      <source>1 of them is also kept elsewhere on this drive, for example by UVR5, so that copy stays.</source>
      <translation>其中 1 個的檔案在這個磁碟的其他地方也有一份（比如 UVR5 裡），所以那一份會保留。</translation>
    </message>
    <message>
      <source>1 of them is hidden by your search.</source>
      <translation>其中 1 個被你的搜尋隱藏了。</translation>
    </message>
    <message>
      <source>1 of them is on a drive with no {0}, like a USB stick or a network drive, so UVR asks again before deleting it for good.</source>
      <translation>其中 1 個位於沒有{0}的磁碟上（比如 U 盤或網路驅動器），所以 UVR 會再問一次，然後才會永久刪除它。</translation>
    </message>
    <message>
      <source>1 part: {names}.</source>
      <translation>1 個聲部（{names}）。</translation>
    </message>
    <message>
      <source>1 pass per file</source>
      <translation>每個檔案處理 1 遍</translation>
    </message>
    <message>
      <source>1 stem</source>
      <translation>1 條分軌</translation>
    </message>
    <message>
      <source>1 stem added.</source>
      <translation>已新增 1 條分軌。</translation>
    </message>
    <message>
      <source>1 stem is no longer where UVR saved it, so it was left out. Run the separation again to make it.</source>
      <translation>原位置找不到 1 條分軌，已跳過。請重新分離以生成該檔案。</translation>
    </message>
    <message>
      <source>1 stem selected. A remix needs at least 2, so select another one or add more later.</source>
      <translation>已選 1 條分軌。混音至少需要 2 條，請再選一條或稍後新增。</translation>
    </message>
    <message>
      <source>1. Only words with no spaces are allowed.
2. No spaces, numbers, or special characters.</source>
      <translation>1. 只允許輸入連續的字母。
2. 請勿使用空格、數字或特殊字元。</translation>
    </message>
    <message>
      <source>1. Open the model page and sign in to Hugging Face. Make an account if you don't have one.
2. Accept the conditions on that page.
3. Open the Files tab and download {file}.
4. Back in UVR, choose Install Model, click Manual, press Choose Model File... and pick the file you downloaded. Then press Install.</source>
      <translation>1. 開啟模型頁面並登入 Hugging Face。如果沒有賬號，就註冊一個。
2. 接受這個頁面上的條件。
3. 開啟 Files 標籤頁，下載 {file}。
4. 回到 UVR，選擇「安裝模型」，點選「手動」，點選「選擇模型檔案...」，然後選中你下載的檔案。最後點選「安裝」。</translation>
    </message>
    <message>
      <source>1. Select two or more files as the input.
2. Choose the Algorithm, which decides how the files are merged.
3. Press Start Processing.
What to know:
- The result is named after the first input file, with the algorithm's name added.
- Combine Inputs adds the files together. Its result ends in _combined.
- The Spectrum algorithms use the FFT Size, Hop Size and Length Handling from the Ensemble page of the Settings Guide.
- No model runs, so it's quick and doesn't need a graphics card.
- Batch Manual Ensemble does the same for whole folders of stems, song by song.</source>
      <translation>1. 選擇至少兩個輸入檔案。
2. 選擇合併演算法。
3. 點選「開始處理」。</translation>
    </message>
    <message>
      <source>12 kHz</source>
      <translation>12 kHz</translation>
    </message>
    <message>
      <source>16 bars</source>
      <translation>16 小節</translation>
    </message>
    <message>
      <source>16 kHz</source>
      <translation>16 kHz</translation>
    </message>
    <message>
      <source>24 kHz</source>
      <translation>24 kHz</translation>
    </message>
    <message>
      <source>4 Stem Ensemble</source>
      <translation>四分軌整合</translation>
    </message>
    <message>
      <source>4 bars</source>
      <translation>4 小節</translation>
    </message>
    <message>
      <source>8 bars</source>
      <translation>8 小節</translation>
    </message>
    <message>
      <source>8 kHz</source>
      <translation>8 kHz</translation>
    </message>
    <message>
      <source>A .bin file is an Apollo model.</source>
      <translation>.bin 檔案是 Apollo 模型。</translation>
    </message>
    <message>
      <source>A .pth file is a VR Architecture model.</source>
      <translation>.pth 檔案是 VR 架構模型。</translation>
    </message>
    <message>
      <source>A DeFormer model ({stems} stems).</source>
      <translation>DeFormer 模型（{stems} 個音軌）。</translation>
    </message>
    <message>
      <source>A Demucs v1 bundle ({klass}).</source>
      <translation>Demucs v1 模型包（{klass}）。</translation>
    </message>
    <message>
      <source>A Demucs v2 network, told by the names of its modules.</source>
      <translation>根據模組名判斷為 Demucs v2 網路。</translation>
    </message>
    <message>
      <source>A Demucs v3/v4 bag: the yaml and the .th files it names.</source>
      <translation>Demucs v3/v4 組合包，包含 YAML 及其引用的 .th 檔案。</translation>
    </message>
    <message>
      <source>A Demucs {version} package ({klass}).</source>
      <translation>Demucs {version} 模型包（{klass}）。</translation>
    </message>
    <message>
      <source>A MIDI file carries a tempo. It does not change when the notes sound, only how a DAW or a notation program draws its bars and beats around them.
- On: the default. The tempo comes from the same detector Key &amp; Tempo Match uses, and the Process Log names it.
- Off: the file is written at 120 BPM. Choose this when the detected tempo is wrong, such as half or double, or when you plan to set the tempo yourself.
Note: The notes keep their real times either way. A song that speeds up or slows down still plays back correctly, but its bars will drift.</source>
      <translation>MIDI 速度決定編曲和制譜軟體如何劃分小節與節拍，不改變音符實際發聲時間。</translation>
    </message>
    <message>
      <source>A MedleyVox voice separator (Conv-TasNet on an STFT filterbank).</source>
      <translation>MedleyVox 人聲分離器（STFT 濾波器組上的 Conv-TasNet）。</translation>
    </message>
    <message>
      <source>A MedleyVox voice separator (Conv-TasNet on an STFT filterbank, an EMA training wrapper: the averaged weights are used).</source>
      <translation>MedleyVox 人聲分離器（STFT 濾波器組上的 Conv-TasNet，使用 EMA 平均權重）。</translation>
    </message>
    <message>
      <source>A MuScriptor music transcription model ({layers} layers).</source>
      <translation>MuScriptor 音樂轉譜模型（{layers} 層）。</translation>
    </message>
    <message>
      <source>A MuScriptor music transcription model ({size}, {layers} layers).</source>
      <translation>MuScriptor 音樂轉譜模型（{size}，{layers} 層）。</translation>
    </message>
    <message>
      <source>A Roformer checkpoint: BS-Roformer and Mel-Band Roformer share one shape, the config tells them apart.{note}</source>
      <translation>Roformer 檢查點。BS 和 Mel-Band Roformer 結構相同，靠配置區分。{note}</translation>
    </message>
    <message>
      <source>A UniverSR audio upscaler (a ConvNeXt flow matching U-Net, {bins} frequency bins, {rates} input rates).</source>
      <translation>UniverSR 音訊超解析度模型（ConvNeXt 流匹配 U-Net，{bins} 個頻點，{rates} 種輸入取樣率）。</translation>
    </message>
    <message>
      <source>A UniverSR audio upscaler (a ConvNeXt flow matching U-Net, {bins} frequency bins, {rates} input rates, a training checkpoint: the model weights are used).</source>
      <translation>UniverSR 訓練檢查點（ConvNeXt 流匹配 U-Net，{bins} 個頻點，{rates} 種輸入取樣率），使用模型權重。</translation>
    </message>
    <message>
      <source>A UniverSR checkpoint for EDM.</source>
      <translation>適用於 EDM 的 UniverSR 檢查點。</translation>
    </message>
    <message>
      <source>A VR model cuts the song into pieces, and the batch size is how many of those pieces go through the model together.
- Larger: can be a little faster on an NVIDIA card, and needs more of the card's memory.
- Default: one piece at a time.
- You can choose from Default up to 64. The result sounds the same at every value.
Please Note: When the performance profile sets this value, the box is locked and its Help Hint shows the value. Choose the Custom profile to set it yourself. On Apple Silicon and DirectML, the Auto profile keeps your own value.
The box is on the VR Architecture page of the Settings Guide.</source>
      <translation>批次大小決定 VR 模型同時處理多少片段。增大可能更快，但佔用更多記憶體。</translation>
    </message>
    <message>
      <source>A VR model works on a spectrogram, which is a picture of the sound's frequencies over time, one slice at a time. The window size is the width of that slice, counted in frames (the small time steps of the picture).
- 512: the default, and a good balance of quality and speed.
- 320: slower. Some listeners find the result cleaner.
- 1024: faster.
You can also type any whole number from 32 to 8192. A larger window needs more memory.</source>
      <translation>VR 模型逐片處理顯示頻率隨時間變化的頻譜圖。視窗大小決定每片的寬度。</translation>
    </message>
    <message>
      <source>A VR6 model expects the song at the sample rate it was trained at. UVR converts the song to this rate for the model, and converts the result back.
- 44100: the default.
- 48000: only for a model whose download page names it.
- 32000: only for a model whose download page names it.
Note: A wrong rate gives a worse result.</source>
      <translation>UVR 會先轉換為 VR6 模型訓練時的取樣率，處理後再轉回。</translation>
    </message>
    <message>
      <source>A bare checkpoint UVR does not recognize: choose its type and its config.{note}</source>
      <translation>無法識別此檢查點，請選擇型別和配置。{note}</translation>
    </message>
    <message>
      <source>A batch ensemble needs at least two sources.</source>
      <translation>批次整合至少需要兩個來源。</translation>
    </message>
    <message>
      <source>A chorus or drop can take more than one part at a time, such as a vocal and a drum part from two different songs. Each layer comes from a different song, and two tracks of the same kind, such as two vocals, are never stacked. Each extra layer has to fit a little better than the minimum to be added.
- 1: one part at a time, the cleanest.
- 2: up to two parts. Recommended.
- 3: up to three, for big choruses.
Verses always take one part at a time.</source>
      <translation>副歌或高潮段可同時疊加不同歌曲的聲部，例如一首的人聲和另一首的鼓。</translation>
    </message>
    <message>
      <source>A component UVR needs is missing from this installation.

Please reinstall UVR, then try again. If you run UVR from its source code, install the missing Python package instead. The Error Log names it.

If this error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log.</source>
      <translation>安裝中缺少必要元件，請重新安裝 UVR。若從原始碼執行，請安裝缺失的依賴。</translation>
    </message>
    <message>
      <source>A denoiser model file doesn't say which sample rate it was trained at. UVR works it out from the model's structure, suggests it, and saves your choice with the model.
- 22050: the published model.
- 44100: the larger version described in the authors' paper.
Please Note: With the wrong rate, the model hears everything at the wrong pitch, and the result is unusable. Only change it if you know your model needs the other rate.</source>
      <translation>降噪模型檔案未註明訓練取樣率。UVR 會根據模型結構推薦取樣率並儲存你的選擇。</translation>
    </message>
    <message>
      <source>A detailed record of your recent runs: the model, the device, how long each step took and how the run ended. Use it to track down a problem or to compare speeds.</source>
      <translation>記錄近期使用的模型、裝置、各步驟耗時及執行結果，方便排查問題。</translation>
    </message>
    <message>
      <source>A different "{name}" is already there: this one is installed as "{new_sig}.th" and the model refers to it by that name.</source>
      <translation>已有不同的同名檔案「{name}」。新檔案將安裝為「{new_sig}.th」，模型引用隨之更新。</translation>
    </message>
    <message>
      <source>A different config named "{source}" is already in UVR's folder: this one is imported as "{name}".</source>
      <translation>已有不同的同名配置「{source}」。將匯入為「{name}」。</translation>
    </message>
    <message>
      <source>A different model named "{name}" is already installed. Install this one under another name, or remove the other first.</source>
      <translation>已安裝不同的同名模型「{name}」。請改名安裝或先移除舊模型。</translation>
    </message>
    <message>
      <source>A digital file stores the sound as a series of samples. On playback, a player rebuilds the smooth wave between them, and that wave can rise higher than any stored sample. These hidden peaks are called true peaks.
- Off: the default. The Ceiling is checked against the stored samples only.
- On: the Limiter also measures the peaks between the samples, the way the ITU-R BS.1770 standard describes, and keeps them under the Ceiling too. This takes longer.
Note: The measurement can read a very high peak slightly low. That's one reason a Ceiling of -1.0 dB is the usual choice for delivery.</source>
      <translation>數字音訊由取樣點組成。播放時重建的連續波形可能高於取樣點的峰值，因此要留出餘量。</translation>
    </message>
    <message>
      <source>A download is still running. Please stop it, or wait for it to finish, before you close UVR.</source>
      <translation>仍在下載。請先停止下載或等待完成，再關閉 UVR。</translation>
    </message>
    <message>
      <source>A few models are kept behind a sign-in by their makers, who ask every user to accept their terms first. The three MuScriptor models of the Audio to MIDI tool are among them. UVR never downloads these models for you, so until you have one, it's grayed out with a Sign in tag in the Download Center and in the model list of its tool.
Click it in the Download Center, or choose it in the model list, and a window shows the steps:
1. Open the model page and sign in to Hugging Face. Make an account if you don't have one.
2. Accept the conditions on that page.
3. Download the file the window names.
4. Back in UVR, choose Install Model, click Manual, press Choose Model File... and pick the file you downloaded. Then press Install.
The buttons of that window:
- Open Model Page: opens the page in your browser. UVR asks before it opens it.
- Install Model...: opens the Install Model window on its Manual tab.
Once it's installed, the model shows in the model list like any other, and the Download Center marks it Installed.
Please Note: Read the model's license and conditions on its page. Following them is between you and its makers.</source>
      <translation>少數模型的作者把模型放在登入之後，要求每位使用者先接受他們的條款。「音訊轉 MIDI」工具所用的三個 MuScriptor 模型都在其中。UVR 從不替你下載這些模型，所以在你拿到它之前，它在「下載中心」和所屬工具的模型列表中都會變灰，並帶有「需登入」標籤。
在「下載中心」中點選它，或在模型列表中選擇它，就會出現一個視窗，顯示具體步驟：
1. 開啟模型頁面並登入 Hugging Face。如果沒有賬號，就註冊一個。
2. 接受這個頁面上的條件。
3. 下載視窗中寫明的檔案。
4. 回到 UVR，選擇「安裝模型」，點選「手動」，點選「選擇模型檔案...」，然後選中你下載的檔案。最後點選「安裝」。
這個視窗中的按鈕：
- 開啟模型頁面：在瀏覽器中開啟這個頁面。UVR 會在開啟前先問你。
- 安裝模型...：開啟「安裝模型」視窗，並直接進入「手動」選項卡。
安裝好之後，這個模型會像其他模型一樣出現在模型列表中，「下載中心」也會把它標記為「已安裝」。
請注意：請在模型頁面上閱讀它的許可證和條件。是否遵守，是你和模型作者之間的事。</translation>
    </message>
    <message>
      <source>A file in the network pack was changed after it was signed, so UVR did not load it.</source>
      <translation>網路包中的檔案在簽名後被改動，UVR 未載入該包。</translation>
    </message>
    <message>
      <source>A file is not the one the model card lists, so UVR did not install it. The page may have changed. Try again.</source>
      <translation>檔案與模型卡不符，未安裝。頁面可能已更新，請重試。</translation>
    </message>
    <message>
      <source>A file the model needs could not be read.</source>
      <translation>無法讀取模型需要的檔案。</translation>
    </message>
    <message>
      <source>A file with this name is already in {0}.</source>
      <translation>{0} 中已有同名檔案。</translation>
    </message>
    <message>
      <source>A filter is on</source>
      <translation>已啟用篩選</translation>
    </message>
    <message>
      <source>A full mix is hard to transcribe, because the instruments cover each other. With Stem-aware on, the song is separated into vocals, drums, bass and the rest, and each stem is transcribed alone. The drum stem can only give drums and the bass stem only bass, so fewer notes land on the wrong instrument.
- Off: the default. The file is transcribed as it is. Use this for a stem or a solo instrument.
- On: best for full songs. The separation runs first, so the run takes longer.
The stems are only used inside the tool. No stem files are saved. The model that separates is the Stem-aware Model on the Time Stretch &amp; Pitch page of the Settings Guide. It needs an installed model that makes 4 or more stems, and you can get one in the Download Center. If there is none, the console says so and the whole song is transcribed instead.</source>
      <translation>混音中樂器相互遮蓋，難以轉譜。啟用分軌識別可先分離人聲、鼓、貝斯等，再分別識別。</translation>
    </message>
    <message>
      <source>A limiter turns the sound down for a moment when a peak is too loud, then lets it come back up.
- Fast: the level comes back sooner. Louder, but busy music can pump (you hear the level breathing).
- Standard: the default, and what earlier versions always did.
- Slow: the level comes back gently. Smoother, but a big hit holds the level down a little longer.
The peak never goes above the Output Ceiling at any setting.</source>
      <translation>限幅器會在峰值過高時短暫降低音量。快速模式恢復較快，聽感更響。</translation>
    </message>
    <message>
      <source>A longer fade blends a part in gently, a shorter one brings it in on the beat. The main track's dip follows the same length.</source>
      <translation>淡入越長，聲部進入越柔和。淡入越短，節拍越鮮明。主軌同步降低音量。</translation>
    </message>
    <message>
      <source>A major</source>
      <translation>A 大調</translation>
    </message>
    <message>
      <source>A major model contributor. Your models and support have been a huge part of UVR's early success. Thank you!</source>
      <translation>重要的模型貢獻者。你的模型和支援是 UVR 早期成功中不可或缺的一部分。謝謝你！</translation>
    </message>
    <message>
      <source>A minor</source>
      <translation>A 小調</translation>
    </message>
    <message>
      <source>A model cuts the song into segments and works on one at a time. The size is counted in frames (the small time steps the model works in), in steps of 32.
- Default: the model's own size. For most original MDX-Net models that's 256.
- Larger, such as 512: can sound slightly better, and needs more memory.
- Smaller: needs less memory.
For MDX23C and Roformer models, this is the model's chunk size, the value its config file calls chunk_size.
- Default uses the chunk size written in the model's config.
- A number sets the chunk to that many frames, so a larger number is a longer chunk.
- With Segment Default on (on the Roformer &amp; MDX23C page), the config's chunk size is always used and this box is ignored.
The Conservative Memory profile sets 256.</source>
      <translation>模型分段處理歌曲，分段大小以幀為單位。幀是模型處理的時間單元。</translation>
    </message>
    <message>
      <source>A model is still being installed. Please wait for it to finish before you close UVR.</source>
      <translation>仍在安裝模型，請等待安裝完成再關閉 UVR。</translation>
    </message>
    <message>
      <source>A model is still downloading. Please stop the download before you close UVR. You can start it again later, and it will continue where it left off.</source>
      <translation>仍在下載模型。關閉前請先停止下載，下次可繼續。</translation>
    </message>
    <message>
      <source>A model is the trained network that separates the song. Every installed separation model is in this list, with its architecture (the kind of network it is, such as Roformer or Demucs) at the right of each row.
- Star: click the star at the left of a row to make the model a favorite. Favorites sit at the top of the list.
- Filter: the small button beside the list narrows it down by architecture, by what a model is best for (such as Vocals or Instrumental), or to your favorites.
- Hover: rest the mouse on a model to see what it's best for.
At the bottom of the list:
- Install Model: add a model file you downloaded yourself.
- Edit Model Config: view or correct the settings saved for the chosen model.
- Manage Models: open the Installed Models page of the Settings Guide on the chosen model.
- Open Model Folder: open the models folder in your file manager.
- Download More Models: open the Download Center.
Note for UVR5 users: Picking a model sets the process method for you, so saved settings work as before.</source>
      <translation>模型是經過訓練、用來分離歌曲的網路。列表顯示所有已安裝的分離模型及其架構。</translation>
    </message>
    <message>
      <source>A model the bag names is missing from the Demucs folder.</source>
      <translation>Demucs 資料夾中缺少組合包指定的模型。</translation>
    </message>
    <message>
      <source>A model works through a song in pieces, called segments, rather than all at once. MDX23C and Roformer models come with a settings file that names the segment size they were trained with.
- On: the default. The model uses the size from its settings file.
- Off: the Segment Size box, just below this check box, decides the size. When that box says Default, the model's own size is still used.
Smaller segments use less graphics card memory.
Note: The Conservative Memory performance profile, on the General page, turns this off and sets a Segment Size of 256.</source>
      <translation>模型逐段處理歌曲。MDX23C 和 Roformer 的配置檔案指定了預設分段大小。</translation>
    </message>
    <message>
      <source>A multi stem model makes three or more stems, such as vocals, drums, bass and other. While Output Stems says All Stems, every stem is saved, and the Advanced Controls only tell you how to save one.
When you pick a single stem in Output Stems, two switches named after that stem appear in the Advanced Controls:
- The first saves only the stem you picked, for example just the drums.
- The second saves only the rest of the song, which is the mix without that stem.
- With neither on, both files are saved.
Note: Only one of the two can be on at a time. With a two stem model, you make the same choice in Output Stems instead.</source>
      <translation>多分軌模型會分離人聲、鼓、貝斯等至少三條分軌。選擇「全部分軌」會全部儲存。</translation>
    </message>
    <message>
      <source>A multi stem model separates a song into three or more parts, called stems. It offers:
- All Stems: saves every stem the model makes, usually drums, bass, other and vocals. Six stem Demucs models add guitar and piano.
- One stem: the run focuses on that stem. Two switches in the Advanced Controls then let you save that stem alone, or the mix without it.</source>
      <translation>可儲存模型生成的全部分軌，也可選擇所需聲部。</translation>
    </message>
    <message>
      <source>A newer version of this network pack was already used here, so UVR did not load the older one.</source>
      <translation>這裡已使用過更新的網路包，未載入舊版。</translation>
    </message>
    <message>
      <source>A performance profile only decides how memory is spent. Mainly it sets the batch size, which is how many pieces of the song a model works on at the same time. More at once is faster and needs more memory.
- Auto (Recommended): the default. On an NVIDIA card every model works on one piece at a time, as UVR5 did. On Apple Silicon and DirectML it keeps your own values.
- Conservative Memory: the smallest batches, a Segment Size of 256 for MDX-Net, Roformer and MDX23C models, and Split Mode on for Demucs (the Demucs Segment stays as you set it). Choose it for a card that runs out of memory or is shared with other programs.
- Maximum Throughput: the largest batches the card's memory allows. The fastest, and the hardest on the card.
- Custom: your own values everywhere, as in UVR5.
Please Note:
- No profile changes the sound. More memory buys speed, not quality.
- A setting the profile controls is locked, and its Help Hint shows the profile's value. Choose Custom to set it yourself.
- Your own values are not lost. They come back when you choose Custom.
- An AMD card is treated like an NVIDIA card only in a ROCm version of UVR.
- If the card still runs out of memory, see GPU Out of Memory.
- If your screen goes black or freezes during a run, see GPU Safe Mode.</source>
      <translation>效能方案主要通過批次大小控制記憶體用量，即同時處理的片段數。</translation>
    </message>
    <message>
      <source>A poor match usually means the two files are not the same recording. An echo warning means the line up may have locked onto a repeat of the sound instead of the real starting point. Either way, the difference track looks like a result, but it isn't one.
- Off: the default. The files are saved, with a warning in the console report.
- On: the run stops and tells you why, and nothing is saved. In a batch, that pair is skipped and the next pair runs.</source>
      <translation>匹配度低通常表示錄音不同。回聲警告表示可能對齊到了重複的聲音。</translation>
    </message>
    <message>
      <source>A processing range is the part of a track you want UVR to work on, such as one chorus. It is a quick way to try settings on one section before you run the whole song.
1. Select a track in the Input Manager, click the Select Audio path of a single-file Audio Tool, or click the path of a Track A or Track B row. Its waveform appears.
2. Click or drag on the waveform to move the playhead (the current play position).
3. Press Set In and Set Out to mark the start and the end of the part to process.
4. To be exact, type a time in the field beside Set In or Set Out, or pick one from its list.
Times can be typed as minutes and seconds (1:23.5), as seconds (83.5) or with hours for a long file (1:02:03). The fields are exact to the millisecond.
Zooming in:
- The magnifier buttons above the waveform zoom in on the range and back out.
- Hold Ctrl and turn the mouse wheel to zoom in or out where the pointer is.
- When zoomed in, the mouse wheel moves along the song. You can also drag the strip at the bottom of the waveform.
- Whole Song shows the whole song again. The range stays as it is.
Keys:
- Space: play or pause.
- I and O: Set In and Set Out.
- [ and ]: move the In point by one second.
- Shift+[ and Shift+]: move the Out point by one second.
- Left and Right: move the playhead by 5 seconds, or 30 with Shift. Zoomed in, the steps are smaller.
- Home and End: jump to the start or the end.
- + and -: zoom in and out.
- Ctrl+0: show the whole song.
Please Note:
- You can also drag the In and Out handles. A range is at least 0.1 seconds long.
- The In point always stays before the Out point. A time past the end of the track stops at the end.
- Zooming only changes what you see. It never changes the sound.
- Play plays the range, so you can choose it by ear. It stops at the Out point.
- Full Track removes the range.
- A track with a range is processed as exactly that part, even when Sample Mode is on.
- Outputs are named after the range, so two ranges of the same track never overwrite each other.
- The range is shown on the track's row. When there is only one input file, the main window shows it beside the path.
- Ranges are remembered the next time UVR starts. They are not part of saved settings.</source>
      <translation>處理範圍就是你希望 UVR 處理的那一部分音軌，比如一段副歌。有了它，在處理整首歌之前，就能先在一小段上快速試試設定。
1. 在「輸入管理器」中選擇一條音軌，點選單檔案音訊工具的「選擇音訊」路徑，或點選「音軌 A」或「音軌 B」行的路徑。它的波形就會出現。
2. 在波形上點選或拖動，移動播放頭（當前的播放位置）。
3. 點選「設定入點」和「設定出點」，標出要處理部分的開頭和結尾。
4. 想要精確的話，在「設定入點」或「設定出點」旁邊的輸入框中輸入時間，或從它的列表中選一個。
時間可以輸入為分和秒（1:23.5）、秒（83.5），長檔案還可以帶上小時（1:02:03）。這些輸入框精確到毫秒。
縮放：
- 波形上方的放大鏡按鈕可以放大到範圍，再縮小回來。
- 按住 Ctrl 鍵並轉動滑鼠滾輪，就能在指標所在位置放大或縮小。
- 放大後，滑鼠滾輪會沿著歌曲移動。你也可以拖動波形底部的捲軸。
- 「整首歌曲」會重新顯示整首歌。範圍保持不變。
按鍵：
- Space：播放或暫停。
- I 和 O：設定入點和設定出點。
- [ 和 ]：把入點移動一秒。
- Shift+[ 和 Shift+]：把出點移動一秒。
- Left 和 Right：把播放頭移動 5 秒，按住 Shift 則移動 30 秒。放大後，步長會更小。
- Home 和 End：跳到開頭或結尾。
- + 和 -：放大和縮小。
- Ctrl+0：顯示整首歌。
請注意：
- 你也可以拖動入點和出點的手柄。範圍至少為 0.1 秒。
- 入點始終在出點之前。超出音軌結尾的時間會停在結尾。
- 縮放只改變你看到的內容。它絕不會改變聲音。
- 「播放」只播放這個範圍，方便你用耳朵來選。它會在出點停止。
- 「完整音軌」會移除範圍。
- 設定了範圍的音軌只會處理這一部分，即使開啟了「片段模式」也一樣。
- 輸出檔案以範圍命名，所以同一條音軌的兩個範圍永遠不會互相覆蓋。
- 範圍會顯示在音軌所在的行上。只有一個輸入檔案時，主視窗會在路徑旁邊顯示它。
- 下次啟動 UVR 時，這些範圍仍會保留。它們不屬於已儲存的設定。</translation>
    </message>
    <message>
      <source>A remix is being made right now. Create Remix works again as soon as it is done.</source>
      <translation>正在製作混音，完成後可再次建立。</translation>
    </message>
    <message>
      <source>A remix needs a second song. Send these stems, then click Add Songs in the AutoMashup window.</source>
      <translation>混音還需要另一首歌。傳送這些分軌後，在自動混搭視窗點選「新增歌曲」。</translation>
    </message>
    <message>
      <source>A remix track is brought to the main track's tempo. Half and double time count as a match, so a 140 BPM song can sit on a 70 BPM one without any change.
- Automatic: every song you added is used. A song within 8% is changed that little. A song further away is changed as far as it needs, and AutoMashup tells you it may sound loose.
- A number you set is a firm limit. Small values keep every song sounding natural, but a song whose tempo is further away is left out of the remix, and the console says so.
- Larger values let more songs fit, at the cost of sound quality: stretched audio starts to sound smeared.</source>
      <translation>混音軌會匹配主軌速度。半速或倍速也算匹配，例如 140 和 70 BPM 可直接配合。</translation>
    </message>
    <message>
      <source>A repository is the online place where a maintainer keeps model files. Right click a row in the Download Center, or press the Menu key, and choose View Model Repository. The repository opens in your browser.
- The Maintainer / Repository column names the repository. For an outside repository, the name is a link that opens the same page.
- UVR shows you the address and asks before it opens the page. Cancel is the default answer, so nothing opens unless you choose Open.
- Use it to see the maintainer's other models and any newer files.
- View Model Repository is grayed out when the catalog doesn't know the repository.</source>
      <translation>倉庫是維護者線上存放模型檔案的地方。在下載中心右鍵點選條目或按選單鍵可檢視相關選項。</translation>
    </message>
    <message>
      <source>A sample is the smallest unit of digital audio, and the time difference between two tracks is rarely a whole number of them. To move Track B by a fraction of a sample, UVR has to calculate new samples between the old ones. The quality of that calculation limits how completely the shared sound can cancel.
- Standard: quick.
- High: the default, and the right choice when you are unsure.
- Best: the slowest and the most exact. The Precise mode uses it.
Note: A shift by a whole number of samples is exact at every setting.</source>
      <translation>取樣點是數字音訊的最小單位。兩軌時間差可能不足整數個取樣點，需對 B 軌做更細的調整。</translation>
    </message>
    <message>
      <source>A second model that runs on the same song, with its result blended into the main model's. Use it when two models each get part of a song right and you want the strengths of both.</source>
      <translation>輔助模型處理同一首歌並與主模型混合，可結合兩個模型各自分離得好的部分。</translation>
    </message>
    <message>
      <source>A secondary model runs on the same song as your main model, and the stems the two make are blended together. A stem is one separated part of the song, such as the vocals or the drums.
- The Secondary Models page of the Settings Guide has a group for each model type: VR Architecture, MDX-Net and Demucs. The group that matches your main model's type is the one used. MDX23C, Roformer, SCNet and Bandit models use the MDX-Net group.
- Each group has a model and a Scale for each stem pair: Vocals/Instrumental, Other/No Other, Bass/No Bass and Drums/No Drums.
- Activate Secondary Model, at the bottom of each group, turns the group on.
Note: Each secondary model adds its own run, so the separation takes longer.</source>
      <translation>輔助模型與主模型處理同一首歌，再按比例混合對應分軌。</translation>
    </message>
    <message>
      <source>A semitone is one step on a piano keyboard. The song is shifted in pitch before the model runs, and the stems (the separated parts) are shifted back afterwards, so your results keep the original pitch.
- A model handles a voice best near the usual singing range. Raising a very deep voice, or lowering a very high one, can help it.
- A positive number raises the pitch the model hears. A negative number lowers it.
- You can choose from -20 to 20. The default is 0, which is off.
- Larger shifts take longer and can lose some of the highest frequencies.</source>
      <translation>半音相當於鋼琴相鄰兩鍵的音高差。分離前先移調，分離後再將分軌移回原調。</translation>
    </message>
    <message>
      <source>A separated stem can come out louder than a file normally holds. Float WAV and MP3 keep those peaks. PCM WAV and FLAC cut them off, which can distort, and the console tells you when that happens.</source>
      <translation>分軌可能超出滿刻度。浮點 WAV 和 MP3 可保留峰值，PCM WAV 和 FLAC 則可能削波失真。</translation>
    </message>
    <message>
      <source>A small dip makes room for the part so the two don't fight. The dip comes in and goes out smoothly with the part. Under a vocal the dip is never deeper than -1.5 dB, so the music stays strong.</source>
      <translation>疊加聲部時平滑降低主軌音量，減少聲音互相遮蓋。</translation>
    </message>
    <message>
      <source>A small volume correction for original MDX-Net models that makes the second stem come out cleaner. Leave it on Auto unless the model's download page names a value.</source>
      <translation>微調原版 MDX-Net 的音量，使第二條分軌更乾淨。除非模型有特殊說明，否則建議自動。</translation>
    </message>
    <message>
      <source>A special job: reverb, echo, noise or crowd taken out of a track or a stem.</source>
      <translation>從音軌或分軌中去除混響、回聲、噪聲或人群聲。</translation>
    </message>
    <message>
      <source>A stem is one part of the song the model separates out, such as the vocals or the drums.
- Two stem model, such as one that makes vocals and instrumental: save both stems, only the first or only the second.
- Multi stem model (three or more stems, such as Demucs): save All Stems or pick one stem. Open the list to see every stem the model makes. When you pick one, two switches named after it appear in the Advanced Controls. One saves that stem alone, the other saves the mix without it.
Saving only the stem you need saves disk space and time.</source>
      <translation>分軌指從歌曲中分離出的一個部分，如人聲或鼓。雙分軌模型通常分離人聲和伴奏。</translation>
    </message>
    <message>
      <source>A stem is one separated part of a song, such as the vocals or the instrumental. These five steps take you from a song to its first stems.
1. Select Input: choose a song, several songs or a whole folder.
2. Select Output: choose the folder the stems will be saved to.
3. Choose Model: if you have no vocal or instrumental model yet, open the list and choose Download More Models at the bottom. It opens the Download Center, where you can get one. For a first try, pick a model made for vocals or instrumentals. Rest the mouse on a model in the list to see what it's best for. The small filter button beside the list can also show only the Vocals or Instrumental models.
4. Output Stems: keep every stem the model makes, or only the one you need.
5. Start Processing: the console under the button tells you what's happening, and the bar shows how far along the job is.
When it's done, the Play button on the same row opens the Finished Results player, where you can listen to the stems and mix them. Everything else on the window is optional, and you can come back to it once you need it.</source>
      <translation>1. 點選「選擇輸入」，選中要分離的音訊。
2. 點選「選擇輸出」，指定儲存資料夾。
3. 在主視窗選擇「分離」。
4. 選擇模型和需要儲存的分軌。
5. 點選「開始處理」。完成後開啟結果播放器試聽。</translation>
    </message>
    <message>
      <source>A stem is one separated part of the song, such as the vocals or the instrumental. An original MDX-Net model makes one stem itself, and the second stem is the song with that stem taken out. Many of these models stop short of the highest frequencies, so everything above the model's range would end up in the second stem.
- On: the default. The song is trimmed to the model's range first, so both stems end at the same frequency.
- Off: the second stem keeps the song's full top end, including everything above the model's range.
It applies when the model's main stem is Vocals or Instrumental. On the MDX-Net page of the Settings Guide, the check box is labeled Match Freq Cut-off.</source>
      <translation>分軌是人聲、伴奏等獨立部分。原版 MDX-Net 直接生成一軌，另一軌由原曲減去該軌得到。</translation>
    </message>
    <message>
      <source>A stem is one separated part of the song, such as the vocals or the instrumental. An original MDX-Net model makes one stem, and UVR makes the other by subtracting that stem from the song. Before the subtraction, the model's stem is turned up by a tiny amount, a number just above 1 such as 1.035, so the subtraction comes out clean.
- Auto: the default. Uses the value stored for the model.
- Calculate: UVR measures the value from the song. This works for a model whose own stem is the instrumental. For any other model it does the same as Auto.
- A typed number: used exactly as you type it.</source>
      <translation>原版 MDX-Net 生成一條分軌，UVR 再計算另一條分軌。</translation>
    </message>
    <message>
      <source>A stem is one separated part of the song, such as the vocals. Most models make one stem, and the second stem is the song with that stem taken out. This option changes how that subtraction is done.
- Off: the default. The subtraction is done on the waveform, the sound wave itself.
- On: the subtraction is done on the spectrogram, a picture of the sound's frequencies over time. It is a little slower and can leave fewer traces of the first stem in the second.
It works with MDX-Net, MDX23C, Roformer and Demucs models. The check box is on the MDX-Net, Roformer &amp; MDX23C and Demucs pages of the Settings Guide.</source>
      <translation>多數模型直接分離一個聲部，再從原曲中減去它得到另一軌。</translation>
    </message>
    <message>
      <source>A stem name can only use letters, in up to three words, for example Lead Vocals. Please change it and try again.</source>
      <translation>分軌名只能用字母，最多三個單詞，例如 Lead Vocals。請修改後重試。</translation>
    </message>
    <message>
      <source>A tensor lies outside the file: it is incomplete or damaged.</source>
      <translation>張量超出檔案範圍，檔案不完整或已損壞。</translation>
    </message>
    <message>
      <source>A time stamp (a number taken from the clock) is put in front of every output file name. When you run the same song again with other settings, each result gets a different number, so every result is kept side by side for comparison.</source>
      <translation>在輸出檔名前加時間戳，避免多次處理同一首歌時覆蓋結果。</translation>
    </message>
    <message>
      <source>A track with inverted polarity has its waveform upside down. Subtracting it from Track A would then add the two tracks together instead of canceling them.
- Automatic: the default. Flips Track B when it matches Track A better that way.
- Normal: never flips it.
- Inverted: always flips it.
The report in the console says what was done.</source>
      <translation>極性反轉會使波形上下顛倒。此時從 A 軌減去它會變成疊加，需先校正極性。</translation>
    </message>
    <message>
      <source>A two stage historical recording denoiser (depth {depth}, {num_stages} stages, STFT {n_fft} / {hop_length}).</source>
      <translation>兩階段老錄音降噪模型（深度 {depth}，{num_stages} 個階段，STFT {n_fft} / {hop_length}）。</translation>
    </message>
    <message>
      <source>A vocal model that removes the vocals first, so the main model can pull the drums, guitar, bass or other instruments out of a cleaner instrumental. Choose one when those stems have vocal bleed, meaning traces of the vocals leaking into them. It makes the separation take longer.</source>
      <translation>先去除人聲，方便主模型從更乾淨的伴奏中提取鼓、吉他、貝斯等樂器。</translation>
    </message>
    <message>
      <source>A vocal-remover v6 model ({kind_text}, n_fft {n_fft}, capacity {nout}/{nout_lstm}).</source>
      <translation>vocal-remover v6 模型（{kind_text}，n_fft {n_fft}，容量 {nout}/{nout_lstm}）。</translation>
    </message>
    <message>
      <source>A vocal-remover v6 model, VR6 for short, keeps most of its settings inside the model file. The hop length, the step between the frames the model looks at, is not stored there, so you set it here.
- Default: half the window. That's 1024 for a model with a 2048 window.
- The other choices are a quarter and an eighth of the window.
Note: A wrong value changes the result.</source>
      <translation>VR6 大部分引數儲存在模型檔案內。幀移是模型處理相鄰兩幀之間的步長。</translation>
    </message>
    <message>
      <source>A# major</source>
      <translation>升 A 大調</translation>
    </message>
    <message>
      <source>A# minor</source>
      <translation>升 A 小調</translation>
    </message>
    <message>
      <source>AGGRESSION SETTING</source>
      <translation>分離強度設定</translation>
    </message>
    <message>
      <source>APOLLO</source>
      <translation>APOLLO</translation>
    </message>
    <message>
      <source>AUDIOSR</source>
      <translation>AUDIOSR</translation>
    </message>
    <message>
      <source>AVAILABLE MODELS</source>
      <translation>可用模型</translation>
    </message>
    <message>
      <source>Ab major</source>
      <translation>降 A 大調</translation>
    </message>
    <message>
      <source>Ab minor</source>
      <translation>降 A 小調</translation>
    </message>
    <message>
      <source>Above this frequency, the target takes most of its phase from the reference. Lower it if you want the swap to reach further down into the sound.</source>
      <translation>高於此頻率時，目標音訊主要使用參考音訊的相位。降低數值可擴大替換範圍。</translation>
    </message>
    <message>
      <source>Accept Any Input</source>
      <translation>接受任意輸入</translation>
    </message>
    <message>
      <source>Accessibility</source>
      <translation>輔助功能</translation>
    </message>
    <message>
      <source>Activate Pre-process Model</source>
      <translation>啟用預處理模型</translation>
    </message>
    <message>
      <source>Activate Secondary Model</source>
      <translation>啟用輔助模型</translation>
    </message>
    <message>
      <source>Adaptive</source>
      <translation>自適應</translation>
    </message>
    <message>
      <source>Add --author with your name or Hugging Face user name.</source>
      <translation>請用 --author 指定你的姓名或 Hugging Face 使用者名稱。</translation>
    </message>
    <message>
      <source>Add Audio Files</source>
      <translation>新增音訊檔案</translation>
    </message>
    <message>
      <source>Add Files</source>
      <translation>新增檔案</translation>
    </message>
    <message>
      <source>Add Files...</source>
      <translation>新增檔案…</translation>
    </message>
    <message>
      <source>Add Folder</source>
      <translation>新增資料夾</translation>
    </message>
    <message>
      <source>Add Folder...</source>
      <translation>新增資料夾…</translation>
    </message>
    <message>
      <source>Add Songs</source>
      <translation>新增歌曲</translation>
    </message>
    <message>
      <source>Add Songs...</source>
      <translation>新增歌曲…</translation>
    </message>
    <message>
      <source>Add Stage</source>
      <translation>新增階段</translation>
    </message>
    <message>
      <source>Add UVR to the command line (PATH)</source>
      <translation>將 UVR 新增到命令列（PATH）</translation>
    </message>
    <message>
      <source>Add a pile of songs and stems, then click Suggest. AutoMashup compares their tempo, their key and the kind of track each one is, and lists the groups that fit best: a main track and up to three songs to add to it.
- Choose a suggestion to use it. Its first song becomes the main track, and the songs that are not in it are muted. Nothing is removed, so you can unmute a song at any time.
- Rest the pointer on a suggestion to see why it fits, such as "close in tempo, the same key".
- It is fast, because every song is analyzed only once. UVR keeps the analysis, so a song you have added before is ready at once, even after you close UVR.
- Suggest is optional. Create Remix works the same with or without it.
Note: Parts of one and the same song are never suggested with each other.</source>
      <translation>新增歌曲和分軌後點擊「推薦」。自動混搭會比較速度、調性和音軌型別，列出合適的組合。</translation>
    </message>
    <message>
      <source>Add at least one song to remix the main track with.</source>
      <translation>請至少新增一首歌與主軌混音。</translation>
    </message>
    <message>
      <source>Add at least two sources.</source>
      <translation>請至少新增兩個來源。</translation>
    </message>
    <message>
      <source>Add audio files to the inputs</source>
      <translation>將音訊檔案新增到輸入列表</translation>
    </message>
    <message>
      <source>Add audio files to this list</source>
      <translation>將音訊檔案新增到此列表</translation>
    </message>
    <message>
      <source>Add every audio file of a folder to the inputs</source>
      <translation>將資料夾中的所有音訊新增到輸入列表</translation>
    </message>
    <message>
      <source>Add from Results</source>
      <translation>從結果新增</translation>
    </message>
    <message>
      <source>Add from Results opens Choose Stems, the list of the songs and stems of your last separation. Select what you want and click Add to AutoMashup.
- You can start small and add more at any time. The stems stay available until your next separation.
- Stems that are already in the list are marked and cannot be added twice.
- The stems arrive labeled, so their kind of track is already set.
- When the stems are in, the line at the bottom of the AutoMashup window says what to do next.
Note: If you have not run a separation since UVR was opened, there is nothing to add yet. The line at the bottom of the AutoMashup window says so.</source>
      <translation>開啟上次分離的歌曲和分軌列表。選中所需內容後點擊「新增到自動混搭」。</translation>
    </message>
    <message>
      <source>Add from Results...</source>
      <translation>從結果新增…</translation>
    </message>
    <message>
      <source>Add the chosen model to Favorites</source>
      <translation>收藏所選模型</translation>
    </message>
    <message>
      <source>Add to AutoMashup</source>
      <translation>新增到自動混搭</translation>
    </message>
    <message>
      <source>Add to Favorites</source>
      <translation>新增到收藏夾</translation>
    </message>
    <message>
      <source>Add {0} to Favorites</source>
      <translation>將 {0} 加入收藏夾</translation>
    </message>
    <message>
      <source>Additional Information</source>
      <translation>補充資訊</translation>
    </message>
    <message>
      <source>Additional Menus &amp; Information</source>
      <translation>其他選單與資訊</translation>
    </message>
    <message>
      <source>Additional Resources &amp; Credits</source>
      <translation>更多資源與致謝</translation>
    </message>
    <message>
      <source>Additional Settings</source>
      <translation>其他設定</translation>
    </message>
    <message>
      <source>Adds a unique number to the front of every output file name, so test runs never replace each other. Useful when you try many settings on one song.</source>
      <translation>給輸出檔名加上唯一編號，方便對比不同設定，避免覆蓋。</translation>
    </message>
    <message>
      <source>Adds stems of your last separation to the list. You choose which ones, and they arrive labeled as Vocals, Drums and so on. You can also drag a stem by its name from the Finished Results window into this one.</source>
      <translation>選擇上次分離的分軌加入列表，自動標明人聲、鼓等型別，也可直接拖入分軌。</translation>
    </message>
    <message>
      <source>Adds technical details to the console, such as how the work was split up and how long each step took. Leave it off unless you want to watch those details live.</source>
      <translation>在控制台顯示任務拆分、各步驟耗時等技術細節。</translation>
    </message>
    <message>
      <source>Adds the ensemble's name to the output file names, so the results of different ensembles are easy to tell apart.</source>
      <translation>在檔名中新增整合方案名稱，方便區分。</translation>
    </message>
    <message>
      <source>Adds the name of the model to every output file name. Use it to compare several models on the same song.</source>
      <translation>在輸出檔名中新增模型名稱，方便對比。</translation>
    </message>
    <message>
      <source>Adds this copy of UVR, once a day, to an anonymous count of how many copies were opened. Nothing about you is sent.</source>
      <translation>每天一次，把這份 UVR 計入一個匿名計數，用來計算有多少份 UVR 被開啟過。不會發送任何關於你的資訊。</translation>
    </message>
    <message>
      <source>Adefossez &amp; Demucs</source>
      <translation>Adefossez &amp; Demucs</translation>
    </message>
    <message>
      <source>Advanced Align Tool Options</source>
      <translation>高階對齊選項</translation>
    </message>
    <message>
      <source>Advanced Controls</source>
      <translation>高階控制</translation>
    </message>
    <message>
      <source>Advanced Demucs Options</source>
      <translation>Demucs 進階選項</translation>
    </message>
    <message>
      <source>Advanced Ensemble Options</source>
      <translation>整合進階選項</translation>
    </message>
    <message>
      <source>Advanced MDX-Net Options</source>
      <translation>MDX-Net 進階選項</translation>
    </message>
    <message>
      <source>Advanced Model Settings</source>
      <translation>模型進階設定</translation>
    </message>
    <message>
      <source>Advanced Multi-Network Options</source>
      <translation>多網路進階選項</translation>
    </message>
    <message>
      <source>Advanced Option Menu</source>
      <translation>進階選項選單</translation>
    </message>
    <message>
      <source>Advanced VR Options</source>
      <translation>VR 進階選項</translation>
    </message>
    <message>
      <source>After a crash, UVR offers to save a report the next time it opens.</source>
      <translation>崩潰後，下次開啟 UVR 時會提示儲存報告。</translation>
    </message>
    <message>
      <source>After a separation, the stems in the Finished Results player can go straight into AutoMashup, the Audio Tool that remixes one song with parts of others.
- Click Remix in AutoMashup, beside Export Mix. The Choose Stems window opens with the songs of the run.
- The song you are listening to is already selected. Click Open in AutoMashup and its stems are there.
- A remix needs at least two songs. Select stems of a second song in Choose Stems, or add the second song later in the AutoMashup window with Add Songs.
- Each stem arrives labeled as what it is, such as Vocals or Drums. AutoMashup knows what goes where, and nothing has to be separated again.
- The volume you set for a stem in the player becomes its starting Level in AutoMashup. A stem you muted in the player starts unselected.
- You can also drag a stem by its name from Finished Results into the AutoMashup window. The pointer turns into an open hand over a name you can drag.
- Dragged anywhere else, such as a folder or a music program, a stem is the saved file itself, copied. The file in your output folder stays where it is.
- When you play a remix in AutoMashup, the Finished Results player pauses, and the other way round, so two songs never play over each other.
Please Note:
- The stems of your last separation stay available until the next one, so you can send them later. Add from Results in the AutoMashup window opens the same list.
- AutoMashup gets the saved files. While a De-mudder slider is below 100%, what you hear is a blend that is not saved yet, so Save De-mudder Blend takes this button's place. Set the slider back to 100% to send the saved stems. To remix the blend, save it first and add that file in AutoMashup with Add Songs.
- During an export, the button makes room for the progress bar and comes back when the export is done.
- After Save Remix, Finished Results shows the remix you saved. The button then lists the stems of your last separation again, so you can keep building on them.</source>
      <translation>完成分離後，可將結果播放器中的分軌直接傳送到自動混搭。</translation>
    </message>
    <message>
      <source>After an error, the Error Log page of the Settings Guide holds the message, the traceback (the technical trail that shows where the error happened) and the settings you were using.
- Copy Log and Save Log... let you take the text with you.
- Open Log Folder opens the logs folder. It holds last_error.txt, which has the most recent error only, and uvr6.log, the running log of the application.
- The Error Log is always in English, whatever language UVR shows, so the developer can read it when you send it. The error message on your screen is in your language.
Attach the error log whenever you report an issue.</source>
      <translation>出錯後可在設定指南的錯誤日誌中檢視訊息和呼叫棧。</translation>
    </message>
    <message>
      <source>After an error, the Error Log page of the Settings Guide shows the message, the technical details and the settings you were using. The same text is saved as last_error.txt in the logs folder.</source>
      <translation>出錯後可在設定指南的錯誤日誌中檢視技術詳情。</translation>
    </message>
    <message>
      <source>After every alignment, the console prints a report of what was found and how well the two tracks cancel. It warns you about a poor match or a suspected echo.</source>
      <translation>每次對齊後，控制台會報告檢測結果及匹配程度。</translation>
    </message>
    <message>
      <source>After lining the tracks up, Align Inputs gives a confidence score: how much of Track A the aligned Track B accounts for. A high score means the two files really contain the same recording.
- The range is 0 to 100 percent. The default is 25.
- A result below this threshold is flagged as a poor match in the report.
- With Strict Mode on, nothing is written for a poor match.
A song and its own instrumental normally score far above 25 percent, so the default suits most uses.</source>
      <translation>輸入對齊後會給出置信度，反映對齊後的音軌與 A 軌的匹配程度。</translation>
    </message>
    <message>
      <source>After the main model makes the vocal stem, the Vocal Splitter Model runs on it and writes two more files: the lead vocals and the backing vocals.
- The list holds the VR and MDX-Net karaoke and backing vocal models you have installed.
- Enable Vocal Split Mode, on the same page, turns it on.
- The split is skipped when the main model is already a karaoke or backing vocal model, and in Ensemble Mode, where several models are run and combined.</source>
      <translation>主模型分離人聲後，再拆分為主唱和和聲。</translation>
    </message>
    <message>
      <source>After the overall line up, also fixes timing that wanders during the track, one short piece at a time. Automatic suits almost everything. Off skips this step.</source>
      <translation>整體對齊後，分段校正隨時間變化的偏差。</translation>
    </message>
    <message>
      <source>After the vocal stem is made, the UVR-DeEcho-DeReverb model takes the reverb and echo out of it.
- Your original vocal file is kept. Two more are written, one marked (Deverbed) and one marked (Reverb Only).
- De-reverb, beside the check box, chooses which vocals are treated.
- It does not run in Ensemble Mode, where several models are run and combined.
Please Note: The model must be installed. You can get it from the Download Center, where it is a VR Architecture model with Specialty as its Use Case. Without it, nothing extra is written, and the console tells you so when the run starts.
The check box is labeled De-reverb Vocals.</source>
      <translation>分離人聲後，用 UVR-DeEcho-DeReverb 去除混響和回聲。</translation>
    </message>
    <message>
      <source>Aggression Setting</source>
      <translation>分離強度</translation>
    </message>
    <message>
      <source>Aggression Setting (VR)</source>
      <translation>分離強度（VR）</translation>
    </message>
    <message>
      <source>Aggression sets how much of the sound a VR model hands to the vocals.
- Higher: fewer vocal remains in the instrumental, but the instrumental may lose some of the music.
- Lower: more of the music is kept, and more of the vocals may stay in the instrumental.
- 0: no aggression is applied.
The default is 5. For stubborn vocals, try 10 or more.
Note: It has no effect on VR6 models.</source>
      <translation>強度越高，VR 模型劃為人聲的內容越多，伴奏中的殘餘人聲越少，也可能混入樂器。</translation>
    </message>
    <message>
      <source>Algorithm (Manual Ensemble)</source>
      <translation>演算法（手動整合）</translation>
    </message>
    <message>
      <source>Alias</source>
      <translation>別名</translation>
    </message>
    <message>
      <source>Align Inputs</source>
      <translation>對齊輸入</translation>
    </message>
    <message>
      <source>Align Inputs is for two versions of the same recording, such as a song and its instrumental. Once the two are lined up exactly, subtracting one from the other cancels everything they share and leaves only what is different.
1. Track A: choose the full version, usually the song.
2. Track B: choose the other version, usually the instrumental.
3. Press Start Processing.
What the tool does for you:
- Works out how far apart the two tracks are in time and moves Track B to match, even by less than a single sample (the smallest unit of digital audio).
- Follows timing that drifts or wanders as the track plays.
- Matches Track B's polarity (whether its waveform is upside down) and its volume to Track A. The Precise mode also matches its tone.
- Saves the difference, which is Track A minus the lined up Track B. It can also save the lined up Track B.
After each run, the console prints a report and warns you if the two tracks didn't match well. The most useful settings are in the Advanced Controls drawer under the main controls. All of them are on the Align Inputs page of the Settings Guide.</source>
      <translation>用於對齊同一錄音的兩個版本，例如原曲與伴奏。</translation>
    </message>
    <message>
      <source>Align Inputs needs two tracks with audio in them. One of the two files is empty.</source>
      <translation>兩條音軌都必須有音訊，其中一個檔案為空。</translation>
    </message>
    <message>
      <source>Align Inputs subtracts one track from the other, and whatever the two share cancels out. Two versions that were mastered or EQ'd differently won't cancel cleanly, however well they are lined up in time, because their tone is different. EQ Matching measures that difference at each frequency and corrects Track B to match Track A.
- Off: the default. The tone of Track B is left alone.
- Global: one correction for the whole track. Right when the difference stays the same from start to finish. The Precise alignment mode uses this.
- Segmented: a separate correction for each stretch of the track, blended smoothly from one to the next. Use it when the tone difference changes over the course of the song. EQ Segment Length sets how long each stretch is.</source>
      <translation>將兩條音軌相減，抵消共同內容。請使用同一錄音的不同版本。</translation>
    </message>
    <message>
      <source>Align Outputs</source>
      <translation>對齊輸出</translation>
    </message>
    <message>
      <source>Aligned</source>
      <translation>已對齊</translation>
    </message>
    <message>
      <source>Alignment</source>
      <translation>對齊</translation>
    </message>
    <message>
      <source>Alignment Mode</source>
      <translation>對齊模式</translation>
    </message>
    <message>
      <source>Alignment report</source>
      <translation>對齊報告</translation>
    </message>
    <message>
      <source>All Architectures</source>
      <translation>所有架構</translation>
    </message>
    <message>
      <source>All Available Models Downloaded</source>
      <translation>所有可用模型均已下載</translation>
    </message>
    <message>
      <source>All Instruments</source>
      <translation>所有樂器</translation>
    </message>
    <message>
      <source>All Models</source>
      <translation>全部模型</translation>
    </message>
    <message>
      <source>All Purposes</source>
      <translation>所有用途</translation>
    </message>
    <message>
      <source>All Stems</source>
      <translation>全部分軌</translation>
    </message>
    <message>
      <source>All Vocal Types</source>
      <translation>所有人聲型別</translation>
    </message>
    <message>
      <source>All Vocals, All Drums and Select None</source>
      <translation>全部人聲、全部鼓聲和取消全選</translation>
    </message>
    <message>
      <source>All done. UVR5 was not changed.</source>
      <translation>已完成。UVR5 未改動。</translation>
    </message>
    <message>
      <source>All {0}</source>
      <translation>全部{0}</translation>
    </message>
    <message>
      <source>All {0} stems</source>
      <translation>所有{0}分軌</translation>
    </message>
    <message>
      <source>Already in AutoMashup</source>
      <translation>已在自動混搭中</translation>
    </message>
    <message>
      <source>Also kept elsewhere on this drive, for example by UVR5. Deleting it here frees no space.</source>
      <translation>這個磁碟的其他地方也有一份（比如 UVR5 裡）。在這裡刪除它不會騰出空間。</translation>
    </message>
    <message>
      <source>Also saves Track B after it has been lined up with Track A. Use it when you want that matched version as a file of its own, not only the difference.</source>
      <translation>同時儲存與 A 軌對齊後的 B 軌。</translation>
    </message>
    <message>
      <source>Also saves a third file: the music with both the vocals and one instrument taken out. For example, choosing Drums, or using a drums model, gives you a drumless instrumental in the same run.</source>
      <translation>同時儲存去除人聲和一種樂器後的第三個檔案。</translation>
    </message>
    <message>
      <source>Also saves two instrumentals from the vocal split: one that keeps only the lead vocals, and one that keeps only the backing vocals, which is the usual karaoke track.</source>
      <translation>另存兩版伴奏，分別保留主唱或和聲。</translation>
    </message>
    <message>
      <source>Always</source>
      <translation>始終</translation>
    </message>
    <message>
      <source>An .onnx file is an MDX-Net model.</source>
      <translation>.onnx 檔案是 MDX-Net 模型。</translation>
    </message>
    <message>
      <source>An AudioSR latent diffusion upscaler (a mel VAE, a UNet and a HiFi-GAN vocoder, {millions:.0f} M inference parameters in {tensors} tensors of the {saved} saved).</source>
      <translation>AudioSR 潛空間擴散超分模型（梅爾 VAE、UNet、HiFi-GAN 聲碼器，{millions:.0f} 百萬推理引數，使用 {tensors} 個張量，共儲存 {saved} 個）。</translation>
    </message>
    <message>
      <source>An alias is the name UVR shows for a model everywhere: the model lists, the Ensemble list, the secondary model lists, saved settings and saved ensembles. You can set it while installing a model, or later on the Installed Models page of the Settings Guide.
- Allowed: letters, digits, spaces and hyphens, up to 25 characters (20 for Apollo models). Each word starts with a capital letter.
- It must be different from the name of every other model of the same architecture.
- The file is never renamed, so favorites, saved settings and saved ensembles keep pointing at the same model.
- Remove Alias brings back the model's original name.
- Demucs models can't have an alias.</source>
      <translation>別名是 UVR 在模型列表、整合列表等位置顯示的模型名稱。</translation>
    </message>
    <message>
      <source>An alias is your own display name for a model. It can use letters, digits, spaces and hyphens, up to 25 characters (20 for Apollo models). The file itself keeps its name.</source>
      <translation>別名可用字母、數字、空格和連字元，最多 25 個字元（Apollo 為 20 個）。檔名不變。</translation>
    </message>
    <message>
      <source>An alias uses letters, digits, spaces and hyphens, up to {alias_limit} characters.</source>
      <translation>別名僅限字母、數字、空格和連字元，最多 {alias_limit} 個字元。</translation>
    </message>
    <message>
      <source>An ensemble needs at least two models. Please select two or more before you save it.</source>
      <translation>整合至少需要兩個模型，請選好後再儲存。</translation>
    </message>
    <message>
      <source>An ensemble needs at least two models. Please select two or more, then save it.</source>
      <translation>請至少選擇兩個模型再儲存整合方案。</translation>
    </message>
    <message>
      <source>An ensemble needs at least two models. Please select two or more, then try again.</source>
      <translation>整合至少需要兩個模型，請選擇後重試。</translation>
    </message>
    <message>
      <source>An ensemble runs every model you tick on the song, then merges their versions of each stem (each separated part, such as the vocal). Different models make different mistakes, so the merged result is usually cleaner than any one of them. It takes one run per model, so it takes longer.
1. Main Stem Pair: choose which stems the ensemble makes, for example Vocals/Instrumental.
2. Ensemble Algorithm: choose how the versions are merged.
3. Available Models: tick two or more models. The list only shows models that can make the pair you chose.
4. Press Start Processing. If something is still missing, a line under the controls tells you what.
Two or three good models are usually enough. Going past four or five rarely improves the result.
Note: Saved Ensembles lets you save and load whole ensembles. The output options are on the Ensemble page of the Settings Guide.</source>
      <translation>整合會逐個執行勾選的模型，再合併各模型對應的分軌。</translation>
    </message>
    <message>
      <source>Analyze</source>
      <translation>分析</translation>
    </message>
    <message>
      <source>Analyze Both</source>
      <translation>分析兩軌</translation>
    </message>
    <message>
      <source>Analyze Both listens to both tracks and fills in the key and the tempo on each track's row.
- The values are suggestions. Change any of them before the run if they look wrong.
- Hover over a detected value to see how confident the analysis is, in percent.
- The console prints what was found and what the run will do.
- The whole file is analyzed, even when you've set the run to process only part of it.
Note: If you skip Analyze Both, or a value the run needs is still Unknown, the run analyzes that track itself.</source>
      <translation>分析兩條音軌並自動填寫各自的調性和速度。</translation>
    </message>
    <message>
      <source>Analyzes your songs again: their tempo, key and sections. AutoMashup does this by itself when you add songs, so you only need it to see it happen or to run it once more.</source>
      <translation>重新分析歌曲的速度、調性和段落。新增歌曲時也會自動分析。</translation>
    </message>
    <message>
      <source>Analyzing new tracks...</source>
      <translation>正在分析新音軌…</translation>
    </message>
    <message>
      <source>Analyzing the key and tempo of both tracks...</source>
      <translation>正在分析兩軌的調性和速度…</translation>
    </message>
    <message>
      <source>Analyzing your songs. The suggestions open when it is done.</source>
      <translation>正在分析歌曲，完成後將顯示推薦。</translation>
    </message>
    <message>
      <source>Analyzing your songs...</source>
      <translation>正在分析歌曲…</translation>
    </message>
    <message>
      <source>Analyzing...</source>
      <translation>正在分析…</translation>
    </message>
    <message>
      <source>Animate the banner</source>
      <translation>啟用橫幅動畫</translation>
    </message>
    <message>
      <source>Anjok07</source>
      <translation>Anjok07</translation>
    </message>
    <message>
      <source>Announce progress to screen readers</source>
      <translation>向螢幕閱讀器播報進度</translation>
    </message>
    <message>
      <source>Another UVR window or a command line run of UVR is still open. Please close it first.</source>
      <translation>另一個 UVR 視窗或在命令列中執行的 UVR 仍然開著。請先關閉它。</translation>
    </message>
    <message>
      <source>Another network pack already provides this network, so UVR did not load the second one.</source>
      <translation>已有其他網路包提供此網路，未重複載入。</translation>
    </message>
    <message>
      <source>Any use case</source>
      <translation>不限用途</translation>
    </message>
    <message>
      <source>Any value from -48 to 48 semitones, which is four octaves either way, in steps of half a semitone. The default is 2.
- 12: one octave up. -12: one octave down.
- 1: one key on a piano, for example from C to C sharp.
The speed stays the same unless Quality is set to Resample.</source>
      <translation>範圍為 -48 到 48 個半音（上下各四個八度），步長為半個半音。</translation>
    </message>
    <message>
      <source>Any value from 0.05 to 20, decimals included. The default is 0.75, three quarters speed, which suits learning or writing down a part.
- 1.0: the original speed.
- 0.75: three quarters speed, and a third longer.
- 0.5: half as fast, and twice as long.
- 2.0: twice as fast, and half as long.</source>
      <translation>範圍為 0.05 至 20，可用小數。預設 0.75 倍速。</translation>
    </message>
    <message>
      <source>Apollo Model Parameters</source>
      <translation>Apollo 模型引數</translation>
    </message>
    <message>
      <source>Apollo Restore</source>
      <translation>Apollo 修復</translation>
    </message>
    <message>
      <source>Apollo chunk size</source>
      <translation>Apollo 分塊大小</translation>
    </message>
    <message>
      <source>Apollo model not valid.
</source>
      <translation>Apollo 模型無效。
</translation>
    </message>
    <message>
      <source>Apollo normally works with all of the sound in your file, including a damaged top end. With a cutoff, UVR removes everything above it first, and Apollo fills it in again.
- Off: the default, and right for most files. Apollo gets the file as it is.
- A frequency: pick one from the list, or type your own from 1 kHz to 22 kHz, such as 15.5 kHz or 15500. Try 16 kHz for a 128 kbps MP3.
Note: Everything above the cutoff is made up by the model, so don't set it lower than you need to. The sound below the cutoff reaches Apollo unchanged.</source>
      <translation>Apollo 通常會處理檔案中的全部聲音，包括受損的高頻。設定截止頻率後，UVR 會先去掉這個頻率以上的所有內容，再由 Apollo 重新補上。
- 關：預設值，適合大多數檔案。檔案會原樣交給 Apollo。
- 一個頻率：從列表中選擇，或者自己輸入 1 kHz 到 22 kHz 之間的值，比如 15.5 kHz 或 15500。對於 128 kbps 的 MP3，可以試試 16 kHz。
注意：截止頻率以上的所有內容都是模型創造出來的，所以不要設得比需要的更低。截止頻率以下的聲音會原封不動地交給 Apollo。</translation>
    </message>
    <message>
      <source>Apollo restores the track in pieces, called chunks, and overlaps them so you can't hear where one ends and the next begins. Each new chunk starts one chunk length divided by this value after the one before. You can set from 0 to 50.
- 2: the default. Every part of the track is restored twice.
- Higher: more passes over every part, smoother joins, longer processing.
- 0 or 1: no overlap. The fastest.</source>
      <translation>Apollo 分塊修復音軌，並將相鄰片段重疊以消除接縫。</translation>
    </message>
    <message>
      <source>Apollo works through the track in pieces, called chunks, of this many seconds. You can set from 1 to 120.
- 5: the default.
- Larger: the model hears more of the track at once, which can make the joins between chunks smoother, but it needs more memory.
- Smaller: needs less memory.
Note: Your performance profile may set this value for you. To set it yourself, choose Custom on the General page of the Settings Guide.</source>
      <translation>設定 Apollo 每次處理的片段時長，單位為秒。</translation>
    </message>
    <message>
      <source>Append Ensemble Name</source>
      <translation>附加整合名稱</translation>
    </message>
    <message>
      <source>Apple GPU Compatibility Issue</source>
      <translation>Apple GPU 相容性問題</translation>
    </message>
    <message>
      <source>Application</source>
      <translation>應用程式</translation>
    </message>
    <message>
      <source>Application Download Center</source>
      <translation>應用下載中心</translation>
    </message>
    <message>
      <source>Application Updates</source>
      <translation>軟體更新</translation>
    </message>
    <message>
      <source>Architecture</source>
      <translation>架構</translation>
    </message>
    <message>
      <source>Architectures</source>
      <translation>架構</translation>
    </message>
    <message>
      <source>Are you sure you want to continue?</source>
      <translation>確定繼續嗎？</translation>
    </message>
    <message>
      <source>Are you sure you want to continue?

The application will need to be restarted.
</source>
      <translation>確定繼續嗎？應用需要重啟。
</translation>
    </message>
    <message>
      <source>Are you sure you want to remove this entry?</source>
      <translation>確定移除此項嗎？</translation>
    </message>
    <message>
      <source>Ask Before Stopping</source>
      <translation>停止前詢問</translation>
    </message>
    <message>
      <source>Ask before stopping a process</source>
      <translation>停止處理前詢問</translation>
    </message>
    <message>
      <source>Asks you to confirm before a running process is stopped.</source>
      <translation>停止正在執行的任務前要求確認。</translation>
    </message>
    <message>
      <source>Audio File Problem</source>
      <translation>音訊檔案問題</translation>
    </message>
    <message>
      <source>Audio Format Settings</source>
      <translation>音訊格式設定</translation>
    </message>
    <message>
      <source>Audio Input Total</source>
      <translation>輸入音訊總數</translation>
    </message>
    <message>
      <source>Audio Separation and CC Karaoke &amp; Friends Discord Communities</source>
      <translation>Audio Separation 和 CC Karaoke &amp; Friends 的 Discord 社群</translation>
    </message>
    <message>
      <source>Audio Tools</source>
      <translation>音訊工具</translation>
    </message>
    <message>
      <source>Audio Tools workflow</source>
      <translation>音訊工具使用流程</translation>
    </message>
    <message>
      <source>Audio files ({patterns});;All files (*)</source>
      <translation>音訊檔案 ({patterns});;所有檔案 (*)</translation>
    </message>
    <message>
      <source>Audio output stopped</source>
      <translation>音訊輸出已停止</translation>
    </message>
    <message>
      <source>Audio to MIDI</source>
      <translation>音訊轉 MIDI</translation>
    </message>
    <message>
      <source>Audio to MIDI is using the CPU, because {reason}. This is slower, and the result is the same.</source>
      <translation>音訊轉 MIDI 正在使用 CPU，原因是{reason}。速度較慢，結果相同。</translation>
    </message>
    <message>
      <source>Audio to MIDI listens to the file and writes down what is played: which notes, when they start and stop, and on which instrument. Piano, guitar, bass, drums, voice and many more can come out, each on a track of its own.
A MIDI file holds notes, not sound. Open it in a DAW (music production software) or a notation program to play the notes with any instrument, edit them or turn them into sheet music. It's saved in your output folder as &lt;name&gt;_(MIDI).mid. When it's done, the Finished Results player plays a listening copy, a simple piano and drums version of the notes, so you can hear what was written.
- A clean stem gives a far better result than a full mix. Separate the song first, or turn on Stem-aware in the Advanced Controls drawer and UVR does it for you.
- The model does not hear how hard a note is played, so every note has the same loudness. A drum hit is written as a very short note.
- Expect mistakes on busy mixes, unusual sounds and heavy effects. The MIDI file is a strong starting point, not a finished score.
- A whole song takes minutes on a graphics card, and much longer on the processor alone. With DirectML, or a card that can't run the model, UVR uses the processor and says so in the console.
Choose a MIDI model first. MuScriptor comes in three sizes. Medium is the one to start with. Small is the practical choice on a computer with only a processor. Large is a 5.1 GB file that needs a graphics card with plenty of memory, and it's slow on the processor alone.
UVR can't download these models for you, because their makers ask every user to sign in and accept their terms. Until you have one, it's grayed out with a Sign in tag in this tool's model list and in the Download Center. Choose it there to see these steps:
1. Open the page of the size you want in your browser: huggingface.co/MuScriptor/muscriptor-small, huggingface.co/MuScriptor/muscriptor-medium or huggingface.co/MuScriptor/muscriptor-large. Sign in to Hugging Face. Make an account if you don't have one.
2. Accept the conditions on that page.
3. Open the Files tab and download model.safetensors.
4. In UVR, open the model list of this tool and choose Install Model. Click Manual, press Choose Model File... and pick the file you downloaded. Then press Install.
The model then shows in the list as MuScriptor_Small, MuScriptor_Medium or MuScriptor_Large.
Please Note: The model is for non-commercial use only, and you may only transcribe music you have the rights to. Both are conditions of its makers.</source>
      <translation>音訊轉 MIDI 會聽你的檔案，把演奏的內容記下來：哪些音符、何時開始和結束、由哪種樂器演奏。鋼琴、吉他、貝斯、鼓、人聲等等都能識別出來，每種各佔一條音軌。
MIDI 檔案裡存的是音符，不是聲音。在 DAW（音樂製作軟體）或打譜軟體中開啟它，就可以用任何樂器演奏這些音符、編輯它們，或把它們變成樂譜。它會以 &lt;name&gt;_(MIDI).mid 儲存在你的輸出資料夾中。完成後，「處理結果」播放器會播放一個試聽版本，用簡單的鋼琴和鼓演奏這些音符，讓你聽聽寫下了什麼。
- 乾淨的分軌比完整混音的效果好得多。先分離歌曲，或在「高階控制」面板中開啟「分軌感知」，讓 UVR 替你完成。
- 模型聽不出音符彈得多重，所以每個音符的響度都一樣。鼓的擊打會被寫成一個很短的音符。
- 遇到編配繁雜的混音、少見的聲音和很重的效果時，難免會出錯。MIDI 檔案是一個很好的起點，而不是完成的樂譜。
- 用顯示卡處理一整首歌需要幾分鐘，只用處理器則要久得多。使用 DirectML 時，或者顯示卡無法執行這個模型時，UVR 會改用處理器，並在控制台中說明。
先選擇一個 MIDI 模型。MuScriptor 有三種大小。建議先用 Medium。只有處理器的電腦，用 Small 最實際。Large 是一個 5.1 GB 的檔案，需要視訊記憶體充足的顯示卡，只用處理器會很慢。
UVR 無法替你下載這些模型，因為它們的作者要求每位使用者登入並接受他們的條款。在你拿到之前，模型在這個工具的模型列表和「下載中心」中都會變灰，並帶有「需登入」標籤。在那裡選擇它，就能看到以下步驟：
1. 在瀏覽器中開啟你想要的大小對應的頁面：huggingface.co/MuScriptor/muscriptor-small、huggingface.co/MuScriptor/muscriptor-medium 或 huggingface.co/MuScriptor/muscriptor-large。登入 Hugging Face。如果還沒有賬號，就註冊一個。
2. 接受那個頁面上的條件。
3. 開啟 Files 標籤頁，下載 model.safetensors。
4. 在 UVR 中開啟這個工具的模型列表，選擇「安裝模型」。點選「手動」，再點選「選擇模型檔案...」，選中你下載的檔案。然後點選「安裝」。
之後，這個模型會以 MuScriptor_Small、MuScriptor_Medium 或 MuScriptor_Large 顯示在列表中。
請注意：這個模型僅限非商業用途，而且你只能轉錄你有權使用的音樂。這兩點都是它的作者提出的條件。</translation>
    </message>
    <message>
      <source>AudioSR</source>
      <translation>AudioSR</translation>
    </message>
    <message>
      <source>AudioSR creates the high frequencies a recording has lost, for speech, music and sound effects. It finds where the real sound in your file ends, keeps everything below that point and generates everything above it.
- There are two models: Basic for any audio, and Speech for voice. Each one is a download of about 6 GB.
- Processing is slow, even on a graphics card. Turn on Sample Mode in Run Options to try it on a short clip first.
- The result is always written at 48 kHz.
- The new high frequencies are made up by the model, not recovered from the file, and they change with the Seed.
Choose an AudioSR model first. In the Download Center, use the Model Family filter to find them. The Processing mode, the Cutoff, the Stereo handling and the sampler settings are in the Advanced Controls drawer under the main controls.</source>
      <translation>AudioSR 用於恢復語音、音樂和音效中丟失的高頻。</translation>
    </message>
    <message>
      <source>AudioSR keeps the sound below the cutoff and replaces everything above it with newly generated sound.
- Auto: the default. UVR measures where almost all of the sound's energy is and cuts there.
- A frequency: a fixed cutoff that you choose. Pick one from the list, or type your own from 1 kHz to 22 kHz, such as 12.5 kHz or 12500.
Note: If there is hiss or noise above the real sound, Auto treats the noise as content and keeps it. In that case, set the cutoff to where the music or speech actually stops.</source>
      <translation>AudioSR 會保留截止頻率以下的聲音，並用新生成的聲音替換以上的全部內容。
- 自動：預設值。UVR 會測量聲音的能量幾乎全部集中在哪裡，並在那裡截止。
- 一個頻率：由你選擇的固定截止頻率。從列表中選擇，或者自己輸入 1 kHz 到 22 kHz 之間的值，比如 12.5 kHz 或 12500。
注意：如果在真實聲音的頻率以上還有嘶嘶聲或噪聲，「自動」會把噪聲當作內容保留下來。這種情況下，請把截止頻率設在音樂或語音實際最高到的頻率。</translation>
    </message>
    <message>
      <source>AudioSR starts from random noise, so every seed gives a slightly different result. The default is 42.
- The authors suggest trying a few seeds and keeping the one that sounds best.
- Keep the same seed to get exactly the same result again.
Please Note: A result only repeats exactly on the same device. Your processor and your graphics card produce different noise from the same seed.</source>
      <translation>AudioSR 從隨機噪聲開始，不同種子會產生略有不同的結果。</translation>
    </message>
    <message>
      <source>Aufr33</source>
      <translation>Aufr33</translation>
    </message>
    <message>
      <source>Author</source>
      <translation>作者</translation>
    </message>
    <message>
      <source>Auto</source>
      <translation>自動</translation>
    </message>
    <message>
      <source>Auto (Recommended)</source>
      <translation>自動（推薦）</translation>
    </message>
    <message>
      <source>Auto (file rate)</source>
      <translation>自動（檔案取樣率）</translation>
    </message>
    <message>
      <source>AutoMashup</source>
      <translation>自動混搭</translation>
    </message>
    <message>
      <source>AutoMashup Rendering</source>
      <translation>自動混搭渲染</translation>
    </message>
    <message>
      <source>AutoMashup Songs</source>
      <translation>自動混搭歌曲</translation>
    </message>
    <message>
      <source>AutoMashup analyzes every song as soon as you add it. It finds the tempo, the key and the sections, picks the song that suits best as the main track, and tells you in one line what the remix will be.
- Click Analyze to run the analysis again.
- The line under the buttons says which song is the main track and which songs are added to it.
- If a song is far from the main track in tempo, the line says it may sound loose. The remix is still made.
- Click Main on a song to choose the main track yourself. AutoMashup then keeps your choice.</source>
      <translation>新增歌曲時自動識別速度、調性和段落。</translation>
    </message>
    <message>
      <source>AutoMashup cannot find this file: {name}. It may have been moved or deleted.</source>
      <translation>自動混搭找不到檔案「{name}」，可能已被移動或刪除。</translation>
    </message>
    <message>
      <source>AutoMashup could not analyze enough of these songs to suggest anything.</source>
      <translation>成功分析的歌曲不足，無法給出推薦。</translation>
    </message>
    <message>
      <source>AutoMashup could not analyze {name}: {why}</source>
      <translation>無法分析「{name}」，原因是{why}</translation>
    </message>
    <message>
      <source>AutoMashup could not split {name} into stems, so it listened for its drums with a simple filter instead.</source>
      <translation>無法分離「{name}」，改用簡單濾波器檢測鼓聲。</translation>
    </message>
    <message>
      <source>AutoMashup could not split {name} into stems, so it was stretched with Finer instead.</source>
      <translation>無法分離「{name}」，改用精細模式拉伸。</translation>
    </message>
    <message>
      <source>AutoMashup could not split {name} into stems, so its drums were thinned with a simple filter instead.</source>
      <translation>無法分離「{name}」，改用簡單濾波器削弱鼓聲。</translation>
    </message>
    <message>
      <source>AutoMashup finds each song's key when you add it, and the line under the song's name shows it. Match Key then moves the other songs to fit the main track's key.
- Automatic: the key the analysis found.
- Any other choice: the key you know is right. The line under the name shows your key, and the next remix uses it.
Please Note:
- A song gets one key. When a song changes key part way through, choose the key of the part you want to hear in the remix. For the main track, that is the key most of the song is in.
- The box shows while Fine Tuning is open. Your choice is kept when you close it.</source>
      <translation>新增歌曲後會自動識別調性，顯示在歌名下方。</translation>
    </message>
    <message>
      <source>AutoMashup finds each song's tempo when you add it, and the line under the song's name shows it.
- Automatic: the tempo the analysis found.
- To correct it, open the list and pick a tempo, or type one from 40 to 250 BPM. The tempo that was found is in the list, so a small correction is easy.
- When you set a tempo, the song is analyzed again so its beats and sections follow your tempo. That takes a few seconds.
- Your tempo guides the beat finder. The beats always sit where they are in the audio, so when the song does not run at the tempo you set, the line under the name says so and shows the tempo of the beats that were found.
- To go back, choose Automatic at the top of the list.
- The box shows while Fine Tuning is open. Your choice is kept when you close it.
Note: Half and double time count as the same tempo. A song read at 70 BPM sits on a 140 BPM song without any change, so that reading does not need a correction.</source>
      <translation>新增歌曲後會自動識別速度，顯示在歌名下方。</translation>
    </message>
    <message>
      <source>AutoMashup found no chorus, drop or verse in the main track to add parts to. The main track should be a whole song, not a short clip or a quiet intro.</source>
      <translation>主軌中未找到可新增聲部的副歌、高潮或主歌段落。</translation>
    </message>
    <message>
      <source>AutoMashup found no other version with these songs and settings. Try a different Remix Amount, Remix Verses, or other remix tracks.</source>
      <translation>當前歌曲和設定沒有其他組合，請調整混音量等設定。</translation>
    </message>
    <message>
      <source>AutoMashup found no part of the remix tracks that fits the main track well enough. Try Remix Verses, a higher Remix Amount, another variation, or other remix tracks.</source>
      <translation>沒有與主軌足夠匹配的片段，請嘗試其他混音版本。</translation>
    </message>
    <message>
      <source>AutoMashup is still creating a remix. Please wait for it to finish, or stop it, before starting another process.</source>
      <translation>仍在建立混音。請等待完成或先停止。</translation>
    </message>
    <message>
      <source>AutoMashup lined {name} up with the main track's beat.</source>
      <translation>已將「{name}」對齊到主軌節拍。</translation>
    </message>
    <message>
      <source>AutoMashup moves a remix track by the smallest step that makes its key fit. A bigger limit lets more songs fit, but a voice moved by more than 2 or 3 semitones starts to sound unnatural.
0 is the same as turning Match Key off.</source>
      <translation>自動混搭會以最小移調量匹配調性。增大上限可增加選擇。</translation>
    </message>
    <message>
      <source>AutoMashup needs a main track and at least one remix track. Open the AutoMashup window, add your songs, and choose which one is the main track.</source>
      <translation>請開啟自動混搭，新增一條主軌和至少一條混音軌。</translation>
    </message>
    <message>
      <source>AutoMashup places parts on the main track's bars, in blocks of this length.
- 4 bars: shorter parts that change more often.
- 8 bars: the length of most musical phrases. Recommended.
- 16 bars: long parts, for songs with long sections.
A short main track automatically uses shorter blocks.</source>
      <translation>按指定小節數在主軌上安排聲部。4 小節適合較短的片段。</translation>
    </message>
    <message>
      <source>AutoMashup sets every part to a level that sits with the main track. Turn a track down if its parts stand out too much, or up if they get lost. The main track itself is never changed.</source>
      <translation>自動調整聲部音量以配合主軌。若某條音軌過響，可手動調低。</translation>
    </message>
    <message>
      <source>AutoMashup works like a DJ who knows every song by heart. It finds the tempo, the beats, the key and the sections (intro, verse, chorus, break, outro) of every song you give it, then looks for the parts of the other songs that fit the main track best, and layers them in.
1. Choose AutoMashup in Choose Audio Tool and click Mashup Console at the end of the Select Audio row. Songs you pick with Select Audio go into AutoMashup too, and the first one is the main track.
2. Drop your songs into the AutoMashup window, or click Add Songs. The first song is the main track.
3. Click Create Remix. The remix is made and you can listen to it right there. Nothing is saved yet.
4. Click Try Another for a different version, as many times as you like, and go back and forth between the versions.
5. Click Save Remix on the version you like. Start Processing in the main window makes and saves a remix in one step, without listening first.
What AutoMashup does:
- The main track keeps its whole structure. Nothing is moved or cut, and the remix is exactly as long as the main track.
- Every other song is sped up or slowed down to the main track's tempo, and moved to its key (by at most 2 semitones by default) when Match Key is on.
- Parts are placed on the main track's bars, mostly in its choruses and drops. Intros, outros and breaks are left alone, so the song still breathes. A part can start a few bars before a chorus, so it lands on the main track's bars.
- A song far from the main track's tempo is still used, and AutoMashup tells you it may sound loose. If you set Max Tempo Change yourself in Fine Tuning, a song beyond it is left out, and the console says which.
- Each part is filtered so it doesn't fight the main track's low end, matched in loudness, and faded in and out.
- The remix is saved under the main track's name with _(AutoMashup).
Please Note:
- It works best with whole songs that have a clear beat. A short clip or a song without drums gives it little to work with.
- Separated stems make cleaner remixes than full songs. Run your remix songs through Separation first, and drop in their Vocals, Drums or Bass. AutoMashup recognizes UVR's own file names.</source>
      <translation>自動混搭會分析速度、節拍、調性和段落，再組合不同歌曲。</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>自動</translation>
    </message>
    <message>
      <source>Automatic ({value})</source>
      <translation>自動（{value}）</translation>
    </message>
    <message>
      <source>Automatic by default. AutoMashup also gives a later chorus the same part as the earlier one, so the hook comes back as it does in a song.
Off: the parts can jump around inside a song, which can sound like a collage.</source>
      <translation>預設自動。後面的副歌可重複使用前面副歌的聲部，保持連貫。</translation>
    </message>
    <message>
      <source>Automatic by default: AutoMashup decides for each part. A part that begins on a strong hit sounds best when it starts right on it, while a part that begins quietly sounds best when it fades in.
Off: every part gets only a very short fade, enough to avoid a click.</source>
      <translation>預設逐個聲部自動決定，以保留開頭的強拍。</translation>
    </message>
    <message>
      <source>Automatic: a part that starts or ends strongly comes in right away, and only quiet edges get the long fade.</source>
      <translation>自動模式下，強起音或強收尾會直接切入或切出，只對較輕的邊緣淡化。</translation>
    </message>
    <message>
      <source>Automatic: when a part continues, AutoMashup prefers the next phrase of the same song, so it sounds like one performance.</source>
      <translation>自動模式下，連續聲部優先使用同一歌曲的下一樂句。</translation>
    </message>
    <message>
      <source>Available</source>
      <translation>可用</translation>
    </message>
    <message>
      <source>Available Models</source>
      <translation>可用模型</translation>
    </message>
    <message>
      <source>Available Storage Low</source>
      <translation>可用儲存空間不足</translation>
    </message>
    <message>
      <source>Average Spectrum</source>
      <translation>頻譜平均</translation>
    </message>
    <message>
      <source>Average Waveform</source>
      <translation>波形平均</translation>
    </message>
    <message>
      <source>Average/Average</source>
      <translation>平均 / 平均</translation>
    </message>
    <message>
      <source>Average/Max Spec</source>
      <translation>平均 / 最大頻譜</translation>
    </message>
    <message>
      <source>Average/Min Spec</source>
      <translation>平均 / 最小頻譜</translation>
    </message>
    <message>
      <source>Avg Spectrum / Avg Spectrum</source>
      <translation>頻譜平均 / 頻譜平均</translation>
    </message>
    <message>
      <source>Avg Waveform / Avg Waveform</source>
      <translation>波形平均 / 波形平均</translation>
    </message>
    <message>
      <source>Avg Waveform / Max Spectrum</source>
      <translation>波形平均 / 最大頻譜</translation>
    </message>
    <message>
      <source>Avg Waveform / Min Spectrum</source>
      <translation>波形平均 / 最小頻譜</translation>
    </message>
    <message>
      <source>B major</source>
      <translation>B 大調</translation>
    </message>
    <message>
      <source>B minor</source>
      <translation>B 小調</translation>
    </message>
    <message>
      <source>BATCH SIZE</source>
      <translation>批次大小</translation>
    </message>
    <message>
      <source>BPM</source>
      <translation>BPM</translation>
    </message>
    <message>
      <source>BS-Polarformer solo voice models.</source>
      <translation>BS-Polarformer 獨唱分離模型。</translation>
    </message>
    <message>
      <source>BS-Roformer Karaoke 3 Stem.</source>
      <translation>BS-Roformer 卡拉 OK 三分軌。</translation>
    </message>
    <message>
      <source>BS-Roformer and Mel-Band Roformer models.</source>
      <translation>BS-Roformer 和 Mel-Band Roformer 模型。</translation>
    </message>
    <message>
      <source>BS-Roformer and Mel-Band Roformer vocal models.</source>
      <translation>BS-Roformer 和 Mel-Band Roformer 人聲模型。</translation>
    </message>
    <message>
      <source>BS-Roformer karaoke and dereverb models.</source>
      <translation>BS-Roformer 卡拉 OK 和去混響模型。</translation>
    </message>
    <message>
      <source>BS.1770 True Peak</source>
      <translation>BS.1770 真峰值</translation>
    </message>
    <message>
      <source>BV Model</source>
      <translation>和聲模型</translation>
    </message>
    <message>
      <source>Back to In</source>
      <translation>返回入點</translation>
    </message>
    <message>
      <source>Backing Vocals</source>
      <translation>和聲</translation>
    </message>
    <message>
      <source>Backing Vocals Only</source>
      <translation>僅和聲</translation>
    </message>
    <message>
      <source>Backing vocal model</source>
      <translation>和聲模型</translation>
    </message>
    <message>
      <source>Backing vocal rebalance</source>
      <translation>和聲再平衡</translation>
    </message>
    <message>
      <source>Balance Value</source>
      <translation>平衡值</translation>
    </message>
    <message>
      <source>Band-limited</source>
      <translation>限頻</translation>
    </message>
    <message>
      <source>Bandit</source>
      <translation>Bandit</translation>
    </message>
    <message>
      <source>Bas Curtiz</source>
      <translation>Bas Curtiz</translation>
    </message>
    <message>
      <source>Bass/No Bass</source>
      <translation>貝斯 / 無貝斯</translation>
    </message>
    <message>
      <source>Batch Dual Processing</source>
      <translation>批次雙軌處理</translation>
    </message>
    <message>
      <source>Batch Manual Ensemble</source>
      <translation>批次手動整合</translation>
    </message>
    <message>
      <source>Batch Manual Ensemble is for when you've run the same songs through several models and each model's results sit in a folder of their own.
- The stack button at the end of the Select Audio row opens the window where you build the plan.
- While a plan is set, the Select Audio box shows it, for example Batch: 6 ensembles from 18 files. The small x at the end of the box clears the plan and goes back to your input files.
- Files are matched across the folders by name, so each song is only merged with its own versions.
- Each stage merges one set of sources with one algorithm.
- A later stage can merge the results of an earlier one.
The plan takes the place of the input list and runs when you press Start Processing.</source>
      <translation>多個模型已分別處理同一批歌曲時，可按歌曲批次合併結果。</translation>
    </message>
    <message>
      <source>Batch Manual Ensemble...</source>
      <translation>批次手動整合…</translation>
    </message>
    <message>
      <source>Batch Manual Ensemble: {plan}
</source>
      <translation>批次手動整合（{plan}）
</translation>
    </message>
    <message>
      <source>Batch Pairs</source>
      <translation>批次配對</translation>
    </message>
    <message>
      <source>Batch Pairs...</source>
      <translation>批次配對…</translation>
    </message>
    <message>
      <source>Batch Process Menu</source>
      <translation>批處理選單</translation>
    </message>
    <message>
      <source>Batch Size</source>
      <translation>批次大小</translation>
    </message>
    <message>
      <source>Batch Size (MDX23C and Roformer)</source>
      <translation>批次大小（MDX23C 和 Roformer）</translation>
    </message>
    <message>
      <source>Batch Size (VR)</source>
      <translation>批次大小（VR）</translation>
    </message>
    <message>
      <source>Batch: 1 ensemble from {files} files</source>
      <translation>批處理：從 {files} 個檔案生成 1 組整合</translation>
    </message>
    <message>
      <source>Batch: {songs} ensembles from {files} files</source>
      <translation>批處理：生成 {songs} 組整合，共 {files} 個檔案</translation>
    </message>
    <message>
      <source>Bb major</source>
      <translation>降 B 大調</translation>
    </message>
    <message>
      <source>Bb minor</source>
      <translation>降 B 小調</translation>
    </message>
    <message>
      <source>Below this frequency, the Phase Swapper leaves the target's phase almost as it was. Raise it if you want more of the low end left alone.</source>
      <translation>低於此頻率時基本保留目標的原始相位。調高可保留更多低頻相位。</translation>
    </message>
    <message>
      <source>Best</source>
      <translation>最佳</translation>
    </message>
    <message>
      <source>Best For</source>
      <translation>適用場景</translation>
    </message>
    <message>
      <source>Best For says what a model was trained to do. It has nothing to do with the architecture. A stem is one part of a song that a model pulls out, such as the vocals or the drums.
- Vocals: the model aims for the cleanest possible vocal.
- Instrumental: the model aims for the cleanest possible instrumental, with the vocals removed. Many models are good at both.
- Karaoke: the model takes out the lead vocal and keeps the backing vocals with the music.
- Multi-Stem: the model makes several stems at once, such as drums, bass, other and vocals.
- Specialty: the model does one particular job, such as removing reverb, echo, noise or crowd sound.
You can narrow the model list to one of these with the filter button beside it, under the Best For heading. The hint that appears over each model in the list and the Download Center use the same categories. In the Download Center the filter is called Use Case.
Note: The categories come from a list that ships with UVR, never from a file name. A model nobody has classified yet only shows when the filter is set to All Purposes.</source>
      <translation>標明模型訓練時的目標用途，與網路架構無關。</translation>
    </message>
    <message>
      <source>Best For tells you what a model was made to produce: Vocals, Instrumental, Karaoke, Multi-Stem or Specialty. A model can be good for more than one of these.</source>
      <translation>標明模型適合提取人聲、伴奏、卡拉 OK 或多個分軌等。</translation>
    </message>
    <message>
      <source>Best Matches</source>
      <translation>最佳匹配</translation>
    </message>
    <message>
      <source>Best for</source>
      <translation>適用場景</translation>
    </message>
    <message>
      <source>Best for a clean instrumental with the vocals taken out.</source>
      <translation>適合去除人聲並提取乾淨的伴奏。</translation>
    </message>
    <message>
      <source>Best for pulling the vocals out of a song.</source>
      <translation>適合從歌曲中提取人聲。</translation>
    </message>
    <message>
      <source>Best for: {0}</source>
      <translation>適用於{0}</translation>
    </message>
    <message>
      <source>BigShifts</source>
      <translation>BigShifts</translation>
    </message>
    <message>
      <source>BigShifts Passes</source>
      <translation>BigShifts 處理次數</translation>
    </message>
    <message>
      <source>BigShifts x{0}</source>
      <translation>BigShifts ×{0}</translation>
    </message>
    <message>
      <source>BigShifts {count} x {step:g} s</source>
      <translation>BigShifts {count} × {step:g} 秒</translation>
    </message>
    <message>
      <source>Bit depth is how finely each sample of the audio is stored. More bits means more precision and larger files.
- PCM_16: 16 bit, CD quality, the smallest files. The default.
- PCM_24: 24 bit, the usual precision in a studio.
- PCM_32 and PCM_U8: 32 bit and 8 bit, rarely needed.
- 32-bit Float and 64-bit Float: store exactly what the model produced, including peaks above full scale (louder than a normal file can hold).
Choose PCM_16 or PCM_24 for files you'll share, and 32-bit Float for stems you'll mix or process further.
Please Note: A PCM file can't hold a peak above full scale, so that peak is clipped (cut off flat at the top). The console tells you when that happens.</source>
      <translation>位深表示每個取樣點的儲存精度，位數越多，精度越高。</translation>
    </message>
    <message>
      <source>Block Length</source>
      <translation>區塊長度</translation>
    </message>
    <message>
      <source>Both outputs are off, so there is nothing to write.</source>
      <translation>兩項輸出均已關閉，沒有可寫入的內容。</translation>
    </message>
    <message>
      <source>Bring Over</source>
      <translation>遷移</translation>
    </message>
    <message>
      <source>Bring Over from UVR5</source>
      <translation>從 UVR5 遷移</translation>
    </message>
    <message>
      <source>Bring Over from UVR5...</source>
      <translation>從 UVR5 遷移…</translation>
    </message>
    <message>
      <source>Bringing over {0}</source>
      <translation>正在遷移 {0}</translation>
    </message>
    <message>
      <source>Bringing your things over...</source>
      <translation>正在遷移資料…</translation>
    </message>
    <message>
      <source>Brings your models, settings and saved settings over from UVR5. UVR5 is not changed.</source>
      <translation>從 UVR5 遷移模型、設定和預設，保留 UVR5 原樣。</translation>
    </message>
    <message>
      <source>Broken or Incompatible File(s) Removed. Check Error Log for details.</source>
      <translation>已移除損壞或不相容的檔案，詳情請檢視錯誤日誌。</translation>
    </message>
    <message>
      <source>Browse...</source>
      <translation>瀏覽…</translation>
    </message>
    <message>
      <source>Built in. UVR already knows this model's settings.</source>
      <translation>已內建。UVR 已知此模型的設定。</translation>
    </message>
    <message>
      <source>Bulk Model Config</source>
      <translation>批次配置模型</translation>
    </message>
    <message>
      <source>By {0}.</source>
      <translation>作者為 {0}。</translation>
    </message>
    <message>
      <source>C major</source>
      <translation>C 大調</translation>
    </message>
    <message>
      <source>C minor</source>
      <translation>C 小調</translation>
    </message>
    <message>
      <source>C# major</source>
      <translation>升 C 大調</translation>
    </message>
    <message>
      <source>C# minor</source>
      <translation>升 C 小調</translation>
    </message>
    <message>
      <source>CHOOSE ALGORITHM</source>
      <translation>選擇演算法</translation>
    </message>
    <message>
      <source>CHOOSE APOLLO MODEL</source>
      <translation>選擇 Apollo 模型</translation>
    </message>
    <message>
      <source>CHOOSE AUDIO TOOL</source>
      <translation>選擇音訊工具</translation>
    </message>
    <message>
      <source>CHOOSE AUDIOSR MODEL</source>
      <translation>選擇 AudioSR 模型</translation>
    </message>
    <message>
      <source>CHOOSE DEMUCS MODEL</source>
      <translation>選擇 Demucs 模型</translation>
    </message>
    <message>
      <source>CHOOSE DENOISER MODEL</source>
      <translation>選擇降噪模型</translation>
    </message>
    <message>
      <source>CHOOSE MDX-NET MODEL</source>
      <translation>選擇 MDX-Net 模型</translation>
    </message>
    <message>
      <source>CHOOSE MEDLEYVOX MODEL</source>
      <translation>選擇 MedleyVox 模型</translation>
    </message>
    <message>
      <source>CHOOSE MIDI MODEL</source>
      <translation>選擇 MIDI 模型</translation>
    </message>
    <message>
      <source>CHOOSE MODEL</source>
      <translation>選擇模型</translation>
    </message>
    <message>
      <source>CHOOSE PROCESS METHOD</source>
      <translation>選擇處理方式</translation>
    </message>
    <message>
      <source>CHOOSE STEM(S)</source>
      <translation>選擇分軌</translation>
    </message>
    <message>
      <source>CHOOSE UNIVERSR MODEL</source>
      <translation>選擇 UniverSR 模型</translation>
    </message>
    <message>
      <source>CHOOSE VR MODEL</source>
      <translation>選擇 VR 模型</translation>
    </message>
    <message>
      <source>CHUNK SIZE</source>
      <translation>分塊大小</translation>
    </message>
    <message>
      <source>CLIP</source>
      <translation>削波</translation>
    </message>
    <message>
      <source>CLIP turns red when what you hear goes past full scale, the loudest level a normal audio file can hold.
- It stays red, so you can check it before you export.
- It resets when you change the mix (a volume, a pan, Mute, Solo, the master volume, the Limiter), when you switch tracks, or when you click it.
- With the Limiter on it stays off, because the Limiter keeps what you hear under its Ceiling.
- Hover over it to see by how many dB the mix went over.
Note: Exporting a mix that clips will distort it, unless the Limiter is on or the format keeps the peaks, as a float WAV or an MP3 does.</source>
      <translation>播放電平超過滿刻度時，削波指示會變紅。</translation>
    </message>
    <message>
      <source>CPU</source>
      <translation>CPU</translation>
    </message>
    <message>
      <source>CUTOFF</source>
      <translation>截止頻率</translation>
    </message>
    <message>
      <source>Can make the newer models run faster on many graphics cards. If your results come out completely silent, turn it off.</source>
      <translation>可在多種顯示卡上加速新模型。若結果完全靜音，請關閉此選項。</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>取消</translation>
    </message>
    <message>
      <source>Cancellation depth: {cancellation_depth_db:.1f} dB</source>
      <translation>抵消深度為 {cancellation_depth_db:.1f} dB</translation>
    </message>
    <message>
      <source>Cancelled at {name}.</source>
      <translation>已在「{name}」處取消。</translation>
    </message>
    <message>
      <source>Cannot Start</source>
      <translation>無法啟動</translation>
    </message>
    <message>
      <source>Cannot create the folder {parent}: {error}</source>
      <translation>無法建立資料夾 {parent}，錯誤為 {error}</translation>
    </message>
    <message>
      <source>Cannot write {part}: {error}</source>
      <translation>無法寫入 {part}，錯誤為 {error}</translation>
    </message>
    <message>
      <source>Cards for this kind of model come in the next UVR update. It installs with Install Model, Manual, for now.</source>
      <translation>後續版本將支援此類模型卡，目前可手動安裝。</translation>
    </message>
    <message>
      <source>Catalog order</source>
      <translation>目錄順序</translation>
    </message>
    <message>
      <source>Ceiling</source>
      <translation>電平上限</translation>
    </message>
    <message>
      <source>Centre Focus</source>
      <translation>中央聚焦</translation>
    </message>
    <message>
      <source>Change Model Default</source>
      <translation>修改模型預設值</translation>
    </message>
    <message>
      <source>Change Model Defaults</source>
      <translation>修改模型預設值</translation>
    </message>
    <message>
      <source>Change Parameters</source>
      <translation>修改引數</translation>
    </message>
    <message>
      <source>Change Pitch</source>
      <translation>變調</translation>
    </message>
    <message>
      <source>Change Pitch transposes every input file by the Semitones value. A semitone is one key on a piano. Positive values go up, negative values go down.
- Quality Faster (the default) or Finer: only the pitch moves. The length and the tempo stay the same. This needs the Rubber Band program.
- Quality Resample: the pitch and the speed move together, like a tape played faster or slower. This needs no extra program.
The output file name ends in _pitch_shifted, and it's saved at 44.1 kHz.</source>
      <translation>按指定半音數調整所有輸入檔案的音高。一個半音相當於鋼琴相鄰兩鍵的音高差。</translation>
    </message>
    <message>
      <source>Change the key or loop a part</source>
      <translation>移調或迴圈片段</translation>
    </message>
    <message>
      <source>Change...</source>
      <translation>更改…</translation>
    </message>
    <message>
      <source>Changed</source>
      <translation>已更改</translation>
    </message>
    <message>
      <source>Changes Track A so it plays in the key and tempo of Track B, or just one of the two. Analyze Both detects the keys and tempos first, and you can correct them before the run.</source>
      <translation>將 A 軌的調性和速度匹配到 B 軌，也可只調整其中一項。</translation>
    </message>
    <message>
      <source>Changes the language of every open window at once. System default uses your computer's language when a translation for it exists.
- More Languages: Installs a language file that someone outside of UVR made. It has to be a .ts file, so UVR can check it for anything harmful. A text that doesn't pass stays in English. UVR can't check what the words say, so only install a file from someone you trust. An installed language can be removed there too.
- Save Language Template: Saves a file with every text in UVR, for when you'd like to translate UVR yourself.
Note: Model names, file names and the technical names of settings are never translated.</source>
      <translation>一次性更改所有已開啟視窗的語言。「系統預設」會在有對應翻譯時使用你電腦的語言。
- 更多語言：安裝由 UVR 以外的人制作的語言檔案。必須是 .ts 檔案，這樣 UVR 才能檢查裡面有沒有有害內容。未通過檢查的文本會保持英文。UVR 無法檢查文字的意思，所以請只安裝你信任的人提供的檔案。已安裝的語言也可以在這裡移除。
- 儲存語言模板：儲存一個包含 UVR 全部文本的檔案，方便你自己翻譯 UVR。
注意：模型名稱、檔名和設定的技術名稱永遠不會被翻譯。</translation>
    </message>
    <message>
      <source>Changes the way the second stem, usually the instrumental, is worked out. Try it when that stem has artifacts, the faint watery or ghostly sounds left where the vocals were. Off by default.</source>
      <translation>改變第二條分軌（通常為伴奏）的計算方式。效果不佳時可以嘗試。</translation>
    </message>
    <message>
      <source>Check</source>
      <translation>檢查</translation>
    </message>
    <message>
      <source>Check for Updates</source>
      <translation>檢查更新</translation>
    </message>
    <message>
      <source>Checking models</source>
      <translation>正在檢查模型</translation>
    </message>
    <message>
      <source>Checking the model...</source>
      <translation>正在檢查模型…</translation>
    </message>
    <message>
      <source>Checks online for a newer version of UVR.</source>
      <translation>聯網檢查 UVR 新版本。</translation>
    </message>
    <message>
      <source>Checks whether one track runs very slightly faster than the other, as recordings made on different devices often do, and gently stretches Track B to keep up. It needs more than a minute of audio.</source>
      <translation>檢查兩軌的播放速度是否略有差異。</translation>
    </message>
    <message>
      <source>Choose Advanced Menu</source>
      <translation>選擇高階選單</translation>
    </message>
    <message>
      <source>Choose Audio Tool</source>
      <translation>選擇音訊工具</translation>
    </message>
    <message>
      <source>Choose Config...</source>
      <translation>選擇配置…</translation>
    </message>
    <message>
      <source>Choose File...</source>
      <translation>選擇檔案…</translation>
    </message>
    <message>
      <source>Choose Input</source>
      <translation>選擇輸入</translation>
    </message>
    <message>
      <source>Choose Model</source>
      <translation>選擇模型</translation>
    </message>
    <message>
      <source>Choose Model File...</source>
      <translation>選擇模型檔案…</translation>
    </message>
    <message>
      <source>Choose Model Param</source>
      <translation>選擇模型引數</translation>
    </message>
    <message>
      <source>Choose Model to Install</source>
      <translation>選擇要安裝的模型</translation>
    </message>
    <message>
      <source>Choose Option</source>
      <translation>選擇選項</translation>
    </message>
    <message>
      <source>Choose Stem Pair</source>
      <translation>選擇分軌組合</translation>
    </message>
    <message>
      <source>Choose Stems</source>
      <translation>選擇分軌</translation>
    </message>
    <message>
      <source>Choose Stems lists the songs of your last separation, one line each.
- The box beside a song selects its stems. The text at the end of the line says which ones are selected.
- The arrow in front of a song shows its stems, each with its own box. Use it to pick only the vocals or only the drums of that song.
- Search songs: type part of a name, and only the songs that match are listed. What you selected in the other songs stays selected.
- The line over the Cancel button counts what is selected and says what a remix still needs. A remix needs at least two songs, so the line tells you when all your stems are from one song. 2 to 8 stems work best. It is only a guide. More still works, but every song adds to the time a remix takes.
- Open in AutoMashup, or Add to AutoMashup, sends the selected stems. Cancel sends nothing.
- On the keyboard: Enter sends the selected stems, Escape cancels, and Ctrl+F goes to the search box.
Please Note:
- A stem that is muted in the Finished Results player starts unselected, and its line says so. You can still select it.
- A stem you turned up or down in the player keeps that volume as its Level in AutoMashup, and its line says so.
- A stem that is already in AutoMashup is marked and cannot be added twice.
- With no songs in AutoMashup yet, the first instrumental you send becomes the main track, the one that is remixed. If you send no instrumental, it is the first stem. You can change it at any time with the Main button in the AutoMashup window.</source>
      <translation>每行列出上次分離的一首歌曲。可按歌曲或單獨按分軌選擇。</translation>
    </message>
    <message>
      <source>Choose a karaoke or backing vocal model here to split the separated vocals into lead vocals and backing vocals. Use it when you need the lead singer and the harmonies as separate files.</source>
      <translation>選擇卡拉 OK 或和聲模型，將已分離的人聲拆成主唱和和聲。</translation>
    </message>
    <message>
      <source>Choose both tracks and press Analyze Both, or type the keys and tempos.</source>
      <translation>請選擇兩軌並點選「分析兩軌」，或手動填寫調性和速度。</translation>
    </message>
    <message>
      <source>Choose the Secondary Model:
Select the secondary model associated with the stem you want to process with the current method.</source>
      <translation>為待處理的分軌選擇對應的輔助模型。</translation>
    </message>
    <message>
      <source>Choose the UVR5 Folder</source>
      <translation>選擇 UVR5 資料夾</translation>
    </message>
    <message>
      <source>Choose the font you like best. It changes the letters everywhere in UVR, including the UVR6 lettering on the banner, and leaves the theme's colors and the sizes alone.
- Plus Jakarta Sans: the default.
- Montserrat: the UVR5 look. Choosing UVR Classic picks it for you.
- Quicksand: soft and rounded.
- Rajdhani: narrow and technical.
- Josefin Sans: elegant and geometric.
- IBM Plex Sans: plain and sturdy.
- Inter: the font UVR6 used before Plus Jakarta Sans.
A new font shows at once in every open window, with no restart.</source>
      <translation>選擇整個 UVR 介面使用的字型，包括 UVR6 字樣。</translation>
    </message>
    <message>
      <source>Choose the model's config</source>
      <translation>請選擇模型的配置檔案</translation>
    </message>
    <message>
      <source>Chooses how Change Pitch moves the pitch.
- Faster: the default. Only the pitch moves, and the length and tempo stay the same. It's Rubber Band's quick engine, the one UVR has always used.
- Finer: only the pitch moves, with Rubber Band's newer engine. It sounds smoother but takes several times longer. It needs Rubber Band 3.0 or newer.
- Resample: changes the pitch by changing the speed, so the length changes too. It sounds like a tape played faster or slower. It needs no extra program.
- Stem-aware: only the pitch moves. UVR separates the song into stems first, shifts each one with the settings that suit it, and puts them back together. It sounds the cleanest on full songs, but it takes much longer and needs a model that makes 4 or more stems.
Faster, Finer and Stem-aware are what UVR5 called Time Correction on. Resample is Time Correction off.
Note: With Resample, the Rubber Band settings do nothing, so they are grayed out.</source>
      <translation>選擇變調方式。預設快速模式只改變音高，保持時長。</translation>
    </message>
    <message>
      <source>Chooses how the De-mudder makes the altered copy of the song that it runs the model on a second time. If you are unsure, keep the default, Combine Methods.</source>
      <translation>選擇去渾濁處理第二次執行模型時如何生成修改後的副本。</translation>
    </message>
    <message>
      <source>Chooses the Rubber Band engine. Time Stretch and AutoMashup each have their own.
- Faster: the default for Time Stretch. The engine UVR has always used. It's quick and works well on most music.
- Finer: the default for AutoMashup. The newer engine. It sounds smoother, most of all on big changes of speed or key, but it takes several times longer. It needs Rubber Band 3.0 or newer.
- Stem-aware: UVR separates the song into stems first, stretches each one with the settings that suit it, and puts them back together. It sounds the cleanest on full songs, but it takes much longer and needs a model that makes 4 or more stems. In AutoMashup, each remix track that is a full song is separated this way once.
Note: Some Rubber Band settings only work with Faster. They do nothing while Finer is chosen, and Stem-aware sets them for each stem itself.</source>
      <translation>選擇 Rubber Band 引擎。時間拉伸和自動混搭可分別設定。</translation>
    </message>
    <message>
      <source>Chooses the engine for this tool. Time Stretch, Change Pitch and AutoMashup each have their own.
- Rubber Band: the default. The engine UVR has always used.
- Signalsmith: a newer engine. It often sounds cleaner on vocals, bass and full mixes, and it keeps the stereo picture. It's weaker on drum hits when the music gets faster.
With Signalsmith, Faster in Quality is its quick setting and Finer is its best one. Stem-aware uses Signalsmith for every stem except the drums, which stay on Rubber Band.
Note: The Rubber Band settings do nothing while Signalsmith is chosen, so they are grayed out. Preserve Formants still works.
Please Note: If Signalsmith can't be started on your computer, UVR uses Rubber Band and says so in the console.</source>
      <translation>為當前工具選擇引擎。時間拉伸、變調和自動混搭各自獨立設定。</translation>
    </message>
    <message>
      <source>Chooses the files for this Audio Tool. They are separate from Select Input, which is only for Separation and Ensemble.</source>
      <translation>選擇當前音訊工具使用的檔案，與分離任務的輸入列表分開。</translation>
    </message>
    <message>
      <source>Chooses the folder your results are saved to. The dropdown at the right end of the row sets the file type: WAV, FLAC or MP3.</source>
      <translation>選擇結果儲存資料夾，右側下拉選單提供更多選項。</translation>
    </message>
    <message>
      <source>Chooses the icon on the Stop button of the main window: a small square in a circle, or a plain square.</source>
      <translation>選擇主視窗中「停止」按鈕的圖示：圓圈裡有一個小方塊，或者單獨一個方塊。</translation>
    </message>
    <message>
      <source>Chooses the model that does the separation. Rest the mouse on a model to see what it's best for. Download More Models, at the bottom of the list, gets you more.</source>
      <translation>選擇分離模型。懸停可檢視適用場景。</translation>
    </message>
    <message>
      <source>Chooses the songs to process: one or more files, or a whole folder. You can also drop files on the row, or click the path to see and manage the list.</source>
      <translation>選擇一個或多個檔案或整個資料夾，也可直接拖入。</translation>
    </message>
    <message>
      <source>Chooses whether AudioSR works in short pieces or on the whole file at once. Chunked suits anything long. Whole file only suits clips of about 10 seconds or less.</source>
      <translation>選擇 AudioSR 分塊處理或整段處理。長音訊建議分塊。</translation>
    </message>
    <message>
      <source>Chooses whether MedleyVox works on the track in short overlapping pieces or on the whole track at once. Chunked, the default, suits most tracks and works on any length.</source>
      <translation>選擇 MedleyVox 按重疊片段處理或一次處理整軌。</translation>
    </message>
    <message>
      <source>Chooses which Rubber Band engine does the pitch and tempo change.
- Fine: the default. The newer engine, which sounds cleaner. It needs Rubber Band 3.0 or newer.
- Standard: the older engine. Faster, but not as clean.
Note: If the installed Rubber Band is too old for Fine, the run uses Standard and says so in the console.</source>
      <translation>選擇用於變調和變速的 Rubber Band 引擎，預設為精細模式。</translation>
    </message>
    <message>
      <source>Chooses which files Align Inputs writes: the aligned Track B, the difference track (Track A minus Track B), or both. Open the menu to tick the ones you want.</source>
      <translation>選擇儲存對齊後的 B 軌、差值軌（A 減 B）或兩者。</translation>
    </message>
    <message>
      <source>Chooses which stems (separated parts of the song) are saved. A two stem model can save both stems or just one. A model with three or more stems offers All Stems or any single one.</source>
      <translation>選擇要儲存的分軌。雙分軌模型可同時儲存兩軌或僅儲存一軌。</translation>
    </message>
    <message>
      <source>Chooses which stems a multi stem model saves: all of them, or just one. A stem is one separated part of the song, such as the drums.</source>
      <translation>選擇多分軌模型要儲存的全部分軌或其中一軌。</translation>
    </message>
    <message>
      <source>Chooses which stems the ensemble makes, such as Vocals and Instrumental, or Drums and No Drums. 4 Stem Ensemble and Multi-stem Ensemble merge every stem the models have in common.</source>
      <translation>選擇整合要生成的分軌，例如人聲和伴奏。</translation>
    </message>
    <message>
      <source>Chooses which vocals the reverb is taken out of: the main vocals, the lead vocals, the backing vocals, or all of them.</source>
      <translation>選擇為主模型人聲、主唱或和聲去混響。</translation>
    </message>
    <message>
      <source>Choosing Models</source>
      <translation>模型選擇指南</translation>
    </message>
    <message>
      <source>Chosen by hand</source>
      <translation>手動選擇</translation>
    </message>
    <message>
      <source>Chunk Size (Apollo)</source>
      <translation>分塊大小（Apollo）</translation>
    </message>
    <message>
      <source>Chunked</source>
      <translation>分塊處理</translation>
    </message>
    <message>
      <source>Circle</source>
      <translation>圓形</translation>
    </message>
    <message>
      <source>Cleans up the stretches of a song with no singing. Where a VR model hears almost nothing but music for a while, it sends that whole stretch to the instrumental. It can also cut quiet vocals, so use it only when instruments leak into the vocal track.</source>
      <translation>清理沒有演唱的片段，減少人聲軌中的殘留雜音。</translation>
    </message>
    <message>
      <source>Clear</source>
      <translation>清除</translation>
    </message>
    <message>
      <source>Clear All</source>
      <translation>全部清除</translation>
    </message>
    <message>
      <source>Clear Auto-Set Cache</source>
      <translation>清除自動設定快取</translation>
    </message>
    <message>
      <source>Clear Inputs</source>
      <translation>清空輸入</translation>
    </message>
    <message>
      <source>Clear Log</source>
      <translation>清空日誌</translation>
    </message>
    <message>
      <source>Clear Loop</source>
      <translation>清除迴圈</translation>
    </message>
    <message>
      <source>Clear Path</source>
      <translation>清除路徑</translation>
    </message>
    <message>
      <source>Clear Selection</source>
      <translation>清除選擇</translation>
    </message>
    <message>
      <source>Clear Selection(s)</source>
      <translation>取消選擇</translation>
    </message>
    <message>
      <source>Clear the batch plan</source>
      <translation>清除批處理方案</translation>
    </message>
    <message>
      <source>Cleared {0} saved model setting(s) for {1}.</source>
      <translation>已清除 {1} 的 {0} 條模型設定。</translation>
    </message>
    <message>
      <source>Click Create Remix to hear your remix.</source>
      <translation>點選「建立混音」試聽。</translation>
    </message>
    <message>
      <source>Click Here to Roll Back</source>
      <translation>點選此處回退</translation>
    </message>
    <message>
      <source>Click the Advanced Controls bar, or press Ctrl+Shift+A, to open up to three settings for the chosen model or tool:
- VR models: Window Size and Aggression Setting. Window Size sets how wide a slice of the song the model looks at in each step, and Aggression sets how strongly the vocals are pulled out.
- MDX-Net models and the newer networks: Segment Size and Overlap. The song is processed in pieces, and these set how long each piece is and how much the pieces overlap.
- Demucs models: Segment and Overlap, which work the same way.
- Most models: the Inference Enhancements button, which holds TTA and Shift Averaging. Both run the model more than once and average the results, which is often a little cleaner but slower.
- Models that make several stems, with one stem chosen in Output Stems: the two switches that save only the chosen stem, or only what is left of the song without it.
- Audio Tools: each tool's own settings. Align Inputs shows its timing, level and drift choices. Apollo Restore shows chunk size, overlap and TTA.
The ... button on the bar, next to the name of the model type or tool, has More Settings, which opens the Settings Guide page with every setting of that model type or tool, and the reset for just those settings. Each setting has its own entry in this guide.
Note: The window keeps its size. The console gets shorter first, and on a small screen the Advanced Controls scroll. With Reduce motion on, they open and close at once.</source>
      <translation>點選「高階控制」欄或按 Ctrl+Shift+A，可展開最多三項設定。</translation>
    </message>
    <message>
      <source>Click the path of a Track A or Track B row to open that track's window. For Matchering and Phase Swapper, the two rows are the target and the reference.
- Choose File picks another file. Open Location opens the file's folder.
- The waveform and its zoom, Set In, Set Out, the time fields and Full Track work as they do in the Input Manager, so you can process only part of the track.
- The range is shown beside the path.
When you process several pairs at once (a batch):
- Range... in the Batch Pairs window opens the same window for the selected file.
- Each pair keeps its own two ranges.
Note: Align Inputs reports the offset between the two ranges, and also where it lands in the full files. Key &amp; Tempo Match treats each range as if it were the whole track.</source>
      <translation>點選音軌 A 或音軌 B 那一行的路徑，就能開啟這條音軌的視窗。對於 Matchering 和「相位交換」，這兩行分別是目標和參考。
- 「選擇檔案」可以換一個檔案。「開啟所在位置」會開啟檔案所在的資料夾。
- 波形及其縮放、「設定入點」、「設定出點」、時間輸入框和「完整音軌」的用法與「輸入管理器」中相同，所以你可以只處理音軌的一部分。
- 範圍會顯示在路徑旁邊。
一次處理多組配對（批次）時：
- 「批次配對」視窗中的「範圍...」會為所選檔案開啟同一個視窗。
- 每組配對都保留它自己的兩個範圍。
注意：「對齊輸入」會報告兩個範圍之間的偏移，以及換算到完整檔案中的偏移。「調性與速度匹配」會把每個範圍當作整條音軌來處理。</translation>
    </message>
    <message>
      <source>Clip Duration</source>
      <translation>片段時長</translation>
    </message>
    <message>
      <source>Clip indicator</source>
      <translation>削波指示</translation>
    </message>
    <message>
      <source>Clipping: peak {0:+.1f} dB</source>
      <translation>已削波，峰值 {0:+.1f} dB</translation>
    </message>
    <message>
      <source>Clock Drift Correction</source>
      <translation>時鐘漂移校正</translation>
    </message>
    <message>
      <source>Clock drift refined: {ppm2:+.2f} ppm residual, {i2:+.2f} samples</source>
      <translation>已微調時鐘漂移，殘差 {ppm2:+.2f} ppm，{i2:+.2f} 個取樣點</translation>
    </message>
    <message>
      <source>Clock drift: track too short for an estimate, skipped</source>
      <translation>音軌太短，已跳過時鐘漂移估算</translation>
    </message>
    <message>
      <source>Clock drift: {ppm:+.1f} ppm measured, below the {drift_min_ppm:g} ppm threshold, not applied</source>
      <translation>時鐘漂移 {ppm:+.1f} ppm，低於 {drift_min_ppm:g} ppm 的閾值，不校正</translation>
    </message>
    <message>
      <source>Clock drift: {ppm:+.1f} ppm over {anchors} anchors, correcting</source>
      <translation>時鐘漂移 {ppm:+.1f} ppm，共 {anchors} 個錨點，正在校正</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>關閉</translation>
    </message>
    <message>
      <source>Close this window (the list is already in use)</source>
      <translation>關閉此視窗（列表已生效）</translation>
    </message>
    <message>
      <source>Closes UVR and opens it again. Your settings are saved first, so UVR comes back the way you left it.
Please Note: UVR won't restart while it's processing, downloading a model or installing one. Wait for that to finish, or stop it, then try again.</source>
      <translation>先儲存設定，再關閉並重新開啟 UVR。</translation>
    </message>
    <message>
      <source>Closes UVR and starts it again with the current settings.</source>
      <translation>按當前設定重啟 UVR。</translation>
    </message>
    <message>
      <source>Combine Inputs</source>
      <translation>合併輸入</translation>
    </message>
    <message>
      <source>Combine Methods</source>
      <translation>組合方法</translation>
    </message>
    <message>
      <source>Combine Stems</source>
      <translation>合併分軌</translation>
    </message>
    <message>
      <source>Combine Stems (Demucs)</source>
      <translation>合併分軌（Demucs）</translation>
    </message>
    <message>
      <source>Combine Stems (MDX23C and Roformer)</source>
      <translation>合併分軌（MDX23C 和 Roformer）</translation>
    </message>
    <message>
      <source>Common problems and how to fix them.</source>
      <translation>常見問題與解決方法。</translation>
    </message>
    <message>
      <source>Community Models</source>
      <translation>社群模型</translation>
    </message>
    <message>
      <source>Community Tier</source>
      <translation>社群級別</translation>
    </message>
    <message>
      <source>Community model, not checked by UVR.</source>
      <translation>社群模型，未經 UVR 驗證。</translation>
    </message>
    <message>
      <source>Compact</source>
      <translation>緊湊</translation>
    </message>
    <message>
      <source>Compensates the audio of the primary stems to allow for a better secondary stem.</source>
      <translation>補償主分軌電平，改善次分軌效果。</translation>
    </message>
    <message>
      <source>Compound</source>
      <translation>複合</translation>
    </message>
    <message>
      <source>Confidence Threshold</source>
      <translation>置信度閾值</translation>
    </message>
    <message>
      <source>Confidence {confidence:.0f}%, cancellation depth {cancellation_depth_db:.1f} dB</source>
      <translation>置信度 {confidence:.0f}%，抵消深度 {cancellation_depth_db:.1f} dB</translation>
    </message>
    <message>
      <source>Confidence: {confidence:.0f}%</source>
      <translation>置信度 {confidence:.0f}%</translation>
    </message>
    <message>
      <source>Confidence: {confidence:.0f}% (peak {peak_prominence:.1f}x)</source>
      <translation>置信度 {confidence:.0f}%（峰值 {peak_prominence:.1f} 倍）</translation>
    </message>
    <message>
      <source>Config</source>
      <translation>配置</translation>
    </message>
    <message>
      <source>Config (json)</source>
      <translation>配置（JSON）</translation>
    </message>
    <message>
      <source>Config (yaml)</source>
      <translation>配置（YAML）</translation>
    </message>
    <message>
      <source>Config files (*.yaml *.yml);;All files (*)</source>
      <translation>配置檔案 (*.yaml *.yml);;所有檔案 (*)</translation>
    </message>
    <message>
      <source>Config found beside the model: {0} ({1}).</source>
      <translation>在模型旁找到配置 {0}（{1}）。</translation>
    </message>
    <message>
      <source>Config: {0}</source>
      <translation>配置：{0}</translation>
    </message>
    <message>
      <source>Configs live in models/MDX_Net_Models/model_data/mdx_c_configs. Drop a new yaml there and reopen this dialog to pick it.</source>
      <translation>配置位於 models/MDX_Net_Models/model_data/mdx_c_configs。請將新 YAML 檔案放入此處。</translation>
    </message>
    <message>
      <source>Confirm</source>
      <translation>確認</translation>
    </message>
    <message>
      <source>Confirm Entries</source>
      <translation>確認條目</translation>
    </message>
    <message>
      <source>Confirm Removal</source>
      <translation>確認移除</translation>
    </message>
    <message>
      <source>Confirm Update</source>
      <translation>確認更新</translation>
    </message>
    <message>
      <source>Conservative Memory</source>
      <translation>節省記憶體</translation>
    </message>
    <message>
      <source>Console</source>
      <translation>控制台</translation>
    </message>
    <message>
      <source>Console Size</source>
      <translation>控制台大小</translation>
    </message>
    <message>
      <source>Copied {0} link(s) to the clipboard.</source>
      <translation>已將 {0} 個連結複製到剪貼簿。</translation>
    </message>
    <message>
      <source>Copied!</source>
      <translation>已複製！</translation>
    </message>
    <message>
      <source>Copies everything shown about the chosen model, its name, type, UID and settings file, in one go. Paste it into a report so others know exactly which model you used.</source>
      <translation>複製所選模型的名稱、型別、UID 和設定等資訊。</translation>
    </message>
    <message>
      <source>Copies the chosen model's UID, the fingerprint UVR uses to recognize it. Include it when you report a problem with a model.</source>
      <translation>複製 UVR 用於識別模型的唯一標識（UID）。</translation>
    </message>
    <message>
      <source>Copies the chosen model's file name, so you can paste it into a message or a search.</source>
      <translation>複製所選模型的檔名，便於貼上或搜尋。</translation>
    </message>
    <message>
      <source>Copies the song's tags (title, artist, album, cover art and so on) into every output file, and adds what each file is to its title. Turn it off if you want outputs without tags.</source>
      <translation>將歌名、藝人、專輯、封面等標籤複製到輸出檔案。</translation>
    </message>
    <message>
      <source>Copy</source>
      <translation>複製</translation>
    </message>
    <message>
      <source>Copy All</source>
      <translation>複製全部</translation>
    </message>
    <message>
      <source>Copy All Text</source>
      <translation>複製全部文本</translation>
    </message>
    <message>
      <source>Copy All puts every line shown about the chosen model on the clipboard:
- Model: the file name.
- Type: the kind of model it is.
- Model UID: the fingerprint UVR recognizes it by.
- Settings File: what the model runs with. That is the file with your own settings for it, the config (a .yaml file) it runs with, or Built in when UVR already knows the model's settings.
Paste it into a bug report or a message so others know exactly which model you used.</source>
      <translation>將所選模型的全部可見資訊複製到剪貼簿。</translation>
    </message>
    <message>
      <source>Copy Link</source>
      <translation>複製連結</translation>
    </message>
    <message>
      <source>Copy Log</source>
      <translation>複製日誌</translation>
    </message>
    <message>
      <source>Copy Name</source>
      <translation>複製名稱</translation>
    </message>
    <message>
      <source>Copy Name puts the chosen model's file name on the clipboard, exactly as it is in the models folder. Paste it wherever you need it, for example when you ask about a model or look it up online.
Note: An alias doesn't change the file name, so this is always the name of the file itself.</source>
      <translation>將模型的原始檔名複製到剪貼簿。</translation>
    </message>
    <message>
      <source>Copy Path</source>
      <translation>複製路徑</translation>
    </message>
    <message>
      <source>Copy UID</source>
      <translation>複製 UID</translation>
    </message>
    <message>
      <source>Copy UID puts the chosen model's UID on the clipboard.
- The UID is a fingerprint of the file's contents. Two files with the same UID are the same model, whatever they are called.
- UVR uses it to find the model's settings.
- Include it when you ask about a model or report a problem with one.
Note: Demucs models have no UID, so Copy UID is not available for them.</source>
      <translation>將模型的唯一標識 UID 複製到剪貼簿。</translation>
    </message>
    <message>
      <source>Copy leaves your original file where it is. Move deletes the original, but only after the model is installed and has passed its check.</source>
      <translation>複製會保留原檔案。移動會在安裝成功後刪除原檔案。</translation>
    </message>
    <message>
      <source>Copy or Move</source>
      <translation>複製或移動</translation>
    </message>
    <message>
      <source>Copy the address of the model's page from your browser and paste it here, or press Paste.
- Links like huggingface.co/name/model, or a folder or file inside it, all work.
- Datasets, Spaces and other websites aren't model pages, so UVR won't use them.
- Press Check, or Enter, to read the page.</source>
      <translation>請從瀏覽器複製模型頁面地址並貼上到這裡。</translation>
    </message>
    <message>
      <source>Copying...</source>
      <translation>正在複製…</translation>
    </message>
    <message>
      <source>Core UVR Developer</source>
      <translation>UVR 核心開發者</translation>
    </message>
    <message>
      <source>Core developer of Facebook's Demucs Music Source Separation.</source>
      <translation>Facebook Demucs 音樂源分離專案核心開發者。</translation>
    </message>
    <message>
      <source>Could not analyze: {why}</source>
      <translation>分析失敗：{why}</translation>
    </message>
    <message>
      <source>Could not change the key: {0}</source>
      <translation>無法移調：{0}</translation>
    </message>
    <message>
      <source>Could not export the mix: {0}</source>
      <translation>無法匯出混音：{0}</translation>
    </message>
    <message>
      <source>Could not find the key. You can pick it from the Key list.</source>
      <translation>未能識別調性，請從調性列表手動選擇。</translation>
    </message>
    <message>
      <source>Could not load the model list: {0}</source>
      <translation>無法載入模型列表：{0}</translation>
    </message>
    <message>
      <source>Could not move {part} onto {dest}: {error}</source>
      <translation>無法將 {part} 移至 {dest}，錯誤為 {error}</translation>
    </message>
    <message>
      <source>Could not open the audio output device</source>
      <translation>無法開啟音訊輸出裝置</translation>
    </message>
    <message>
      <source>Could not open the results: {0}</source>
      <translation>無法開啟結果：{0}</translation>
    </message>
    <message>
      <source>Could not open: {0}</source>
      <translation>無法開啟：{0}</translation>
    </message>
    <message>
      <source>Could not reach {host}</source>
      <translation>無法連線 {host}</translation>
    </message>
    <message>
      <source>Could not read the manual download list {name}: {error}</source>
      <translation>無法讀取手動下載列表 {name}，錯誤為 {error}</translation>
    </message>
    <message>
      <source>Could not read {part}: {error}</source>
      <translation>無法讀取 {part}，錯誤為 {error}</translation>
    </message>
    <message>
      <source>Could not save: {0}</source>
      <translation>無法儲存：{0}</translation>
    </message>
    <message>
      <source>Could not write {name}: the write returned nothing</source>
      <translation>無法寫入 {name}，寫入操作未返回資料</translation>
    </message>
    <message>
      <source>Could not write {name}: {error}</source>
      <translation>無法寫入 {name}，錯誤為 {error}</translation>
    </message>
    <message>
      <source>Count This Copy</source>
      <translation>統計這份副本</translation>
    </message>
    <message>
      <source>Count this copy</source>
      <translation>統計這份副本</translation>
    </message>
    <message>
      <source>Create Difference Track</source>
      <translation>建立差值軌</translation>
    </message>
    <message>
      <source>Create Remix</source>
      <translation>建立混音</translation>
    </message>
    <message>
      <source>Create Remix makes the best remix AutoMashup can find with the songs and settings as they are now. It takes a moment, and Stop ends it.
- The remix appears under Remix and starts playing by itself, and the line at the bottom of the window says so. Nothing is written to your output folder yet.
- Changed a song, a Level or a setting? Click Create Remix again and you get a new version. The earlier ones are kept.
- If nothing changed, Create Remix takes you back to the version you already have. Use Try Another for a different one.</source>
      <translation>根據當前歌曲和設定生成匹配度最高的混音。</translation>
    </message>
    <message>
      <source>Created the BigShifts method. A major contributor to the community.</source>
      <translation>開發了 BigShifts 方法。社群的重要貢獻者。</translation>
    </message>
    <message>
      <source>Created the MSST repository, a useful framework for training many of the separation models UVR supports.</source>
      <translation>建立了 MSST 程式碼庫，一個實用的框架，可用於訓練 UVR 支援的許多分離模型。</translation>
    </message>
    <message>
      <source>Creating another version...</source>
      <translation>正在建立另一版本…</translation>
    </message>
    <message>
      <source>Creating the remix...</source>
      <translation>正在建立混音…</translation>
    </message>
    <message>
      <source>Credits</source>
      <translation>致謝</translation>
    </message>
    <message>
      <source>Crispness</source>
      <translation>清晰度</translation>
    </message>
    <message>
      <source>Crispness is Rubber Band's own quick setting. Each level sets the window, the transients and the phase lamination together.
- 0: the smoothest, for slow pads and strings.
- 1: smooth, made for piano.
- 2 and 3: softer attacks.
- 4: sharp attacks with fewer artifacts in the highs.
- 5: the default, good for most music.
- 6: the sharpest, may be good for drums.
Note: Any level but 5 decides Window, Transient Detector, Transients and Phase Lamination itself, so they are grayed out. Finer doesn't use Crispness.
Each tool keeps its own, so a change here never touches another tool.</source>
      <translation>Rubber Band 的快捷設定，可同時調整視窗和瞬態等引數。</translation>
    </message>
    <message>
      <source>Crispness sets this option. Set Crispness to 5 to choose it here.</source>
      <translation>此選項由清晰度控制。設為 5 後可手動選擇。</translation>
    </message>
    <message>
      <source>Cross Correlation</source>
      <translation>互相關</translation>
    </message>
    <message>
      <source>Current Application Version: Ultimate Vocal Remover {0}
Current Patch Version: {1}

Copyright (c) 2022 Ultimate Vocal Remover

UVR is free and open source. The MIT license at the end of this page covers the
UVR code only. It does not cover the libraries UVR runs on, or the networks and
models it can use. Each of those belongs to its authors and has its own license.
They are listed on this page under Libraries, Programs and Networks.

UVR is meant to be a Swiss Army knife for audio: one free tool that brings the
work of many authors together so that anyone can use it. Please credit us if you
use our code for projects unrelated to UVR, and credit the authors of the
libraries, networks and models you use through it.

{2}This bundle contains the UVR interface, Python, PyTorch, and other
dependencies needed to run the application effectively.

Website Links: This application, System or Service(s) may contain links to
other websites and downloads, and they are solely provided to you as an
additional convenience. You understand and acknowledge that by clicking
or activating such links you are accessing a site or service outside of
this application, and that we do not screen, review, approve, or otherwise
endorse any content or information contained in these linked websites.
You acknowledge and agree that we, our affiliates and partners are not
responsible for the contents of any of these linked websites, including
the accuracy or availability of information provided by the linked websites,
and we make no representations or warranties regarding your use of
the linked websites.

This application is MIT Licensed

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
</source>
      <translation>Current Application Version: Ultimate Vocal Remover {0}
Current Patch Version: {1}

Copyright (c) 2022 Ultimate Vocal Remover

UVR is free and open source. The MIT license at the end of this page covers the
UVR code only. It does not cover the libraries UVR runs on, or the networks and
models it can use. Each of those belongs to its authors and has its own license.
They are listed on this page under Libraries, Programs and Networks.

UVR is meant to be a Swiss Army knife for audio: one free tool that brings the
work of many authors together so that anyone can use it. Please credit us if you
use our code for projects unrelated to UVR, and credit the authors of the
libraries, networks and models you use through it.

{2}This bundle contains the UVR interface, Python, PyTorch, and other
dependencies needed to run the application effectively.

Website Links: This application, System or Service(s) may contain links to
other websites and downloads, and they are solely provided to you as an
additional convenience. You understand and acknowledge that by clicking
or activating such links you are accessing a site or service outside of
this application, and that we do not screen, review, approve, or otherwise
endorse any content or information contained in these linked websites.
You acknowledge and agree that we, our affiliates and partners are not
responsible for the contents of any of these linked websites, including
the accuracy or availability of information provided by the linked websites,
and we make no representations or warranties regarding your use of
the linked websites.

This application is MIT Licensed

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>自訂</translation>
    </message>
    <message>
      <source>Custom stem name</source>
      <translation>自訂分軌名</translation>
    </message>
    <message>
      <source>Cutoff (Apollo)</source>
      <translation>截止頻率（Apollo）</translation>
    </message>
    <message>
      <source>Cutoff (AudioSR)</source>
      <translation>截止頻率（AudioSR）</translation>
    </message>
    <message>
      <source>Cyru5</source>
      <translation>Cyru5</translation>
    </message>
    <message>
      <source>D major</source>
      <translation>D 大調</translation>
    </message>
    <message>
      <source>D minor</source>
      <translation>D 小調</translation>
    </message>
    <message>
      <source>D# major</source>
      <translation>升 D 大調</translation>
    </message>
    <message>
      <source>D# minor</source>
      <translation>升 D 小調</translation>
    </message>
    <message>
      <source>DDIM STEPS</source>
      <translation>DDIM 步數</translation>
    </message>
    <message>
      <source>DDIM Steps (AudioSR)</source>
      <translation>DDIM 步數（AudioSR）</translation>
    </message>
    <message>
      <source>Db major</source>
      <translation>降 D 大調</translation>
    </message>
    <message>
      <source>Db minor</source>
      <translation>降 D 小調</translation>
    </message>
    <message>
      <source>De-echo, de-reverb and denoise models.</source>
      <translation>去回聲、去混響及降噪模型。</translation>
    </message>
    <message>
      <source>De-mudder</source>
      <translation>去渾濁</translation>
    </message>
    <message>
      <source>De-mudder Amount</source>
      <translation>去渾濁強度</translation>
    </message>
    <message>
      <source>De-mudder Method</source>
      <translation>去渾濁方式</translation>
    </message>
    <message>
      <source>De-mudder Options</source>
      <translation>去渾濁選項</translation>
    </message>
    <message>
      <source>De-reverb</source>
      <translation>去混響</translation>
    </message>
    <message>
      <source>De-reverb Vocals</source>
      <translation>人聲去混響</translation>
    </message>
    <message>
      <source>De-reverb Vocals is on, but {stem} is not installed. No deverbed files will be saved. The model is available in the Download Center under VR Architecture.</source>
      <translation>已啟用人聲去混響，但未安裝 {stem}，不會儲存去混響檔案。</translation>
    </message>
    <message>
      <source>Decides how Normalize Output treats the stems (the separated parts) of one song.
- Linked: the default. Finds the loudest peak among all the stems of a song and gives every stem the same volume change. The stems keep their balance, and together they add up to the original song at the new volume. Pick this if you're unsure.
- Per Stem: brings each stem to the Target separately. Quiet stems get louder, so the balance between the stems changes.</source>
      <translation>設定輸出歸一化如何處理同一歌曲的各條分軌。</translation>
    </message>
    <message>
      <source>Decides how much of the graphics card's memory UVR uses to go faster. Auto picks values for your card and suits most people. None of the profiles changes the sound.</source>
      <translation>控制 UVR 利用多少視訊記憶體加速處理，自動模式會選擇適合的引數。</translation>
    </message>
    <message>
      <source>Decides what happens when the files being merged aren't the same length. Pad to Longest fills the shorter ones out with silence. Trim to Shortest cuts every file down to the shortest one.</source>
      <translation>設定待合併檔案長度不一致時的處理方式，可補齊至最長。</translation>
    </message>
    <message>
      <source>Decides whether this model works on the Pre-process Model's instrumental while Activate Pre-process Model is on. Automatic is the default and the right choice for most models. Choose Always for an instrument model UVR does not recognize.</source>
      <translation>決定啟用預處理時，此模型是否處理預處理模型生成的伴奏。</translation>
    </message>
    <message>
      <source>Default</source>
      <translation>預設</translation>
    </message>
    <message>
      <source>Default output path saved.</source>
      <translation>已儲存預設輸出路徑。</translation>
    </message>
    <message>
      <source>Defined Parameters Deleted</source>
      <translation>已刪除自訂引數</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>刪除</translation>
    </message>
    <message>
      <source>Delete Models</source>
      <translation>刪除模型</translation>
    </message>
    <message>
      <source>Delete Selected Models...</source>
      <translation>刪除所選模型...</translation>
    </message>
    <message>
      <source>Delete User Saved Setting</source>
      <translation>刪除使用者預設</translation>
    </message>
    <message>
      <source>Delete for Good</source>
      <translation>永久刪除</translation>
    </message>
    <message>
      <source>Delete it for good? It can't be brought back afterwards.</source>
      <translation>要永久刪除它嗎？刪除後就無法找回了。</translation>
    </message>
    <message>
      <source>Delete them for good? They can't be brought back afterwards.</source>
      <translation>要永久刪除它們嗎？刪除後就無法找回了。</translation>
    </message>
    <message>
      <source>Delete these {0} models?</source>
      <translation>要刪除這 {0} 個模型嗎？</translation>
    </message>
    <message>
      <source>Delete this model?</source>
      <translation>要刪除這個模型嗎？</translation>
    </message>
    <message>
      <source>Deleted {0} for good.</source>
      <translation>已永久刪除 {0}。</translation>
    </message>
    <message>
      <source>Deleted {0} models for good.</source>
      <translation>已永久刪除 {0} 個模型。</translation>
    </message>
    <message>
      <source>Deleted {0} models. They're in the {1}.</source>
      <translation>已刪除 {0} 個模型。它們在{1}中。</translation>
    </message>
    <message>
      <source>Deleted {0}. It's in the {1}.</source>
      <translation>已刪除 {0}。它在{1}中。</translation>
    </message>
    <message>
      <source>Deleting for good frees {0} right away.</source>
      <translation>永久刪除會立即騰出 {0}。</translation>
    </message>
    <message>
      <source>Deleting models you no longer use gives space back on your drive once you empty the Recycle Bin.
- Tick each model you want to delete. Search narrows the list, and Select All ticks every model the list shows. The line under the list says how many are ticked, and how many of them your search hides.
- Click Delete Selected Models. UVR asks first, and says which models and how much space emptying the Recycle Bin gives back.
The files go to the Recycle Bin (the Trash on a Mac), so you can bring a model back from there until you empty it. A model's alias goes with it. Its saved settings stay, so they're back if you install it again. A Demucs model is several files, so bring back every file that went with it.
If a deleted model was picked anywhere, for example on a page, as a secondary model or in the Ensemble list, that choice is cleared.
Ticks are for now. Leaving the page or closing the Settings Guide clears them.
Note: A model brought over from UVR5 on the same drive is shared with UVR5. Deleting it here removes it from UVR6 only, UVR5 keeps it, and no space comes back.
Note: A drive with no Recycle Bin, like a USB stick or a network drive, can't take deleted models. UVR asks again before deleting them there for good, and then they can't be brought back.
Note: Models can't be deleted while UVR is processing, or while a model is downloading or being installed.</source>
      <translation>刪除不再使用的模型，清空回收站後，就能把磁碟空間騰出來。
- 勾選每個要刪除的模型。「搜尋」可以縮小列表範圍，「全選」會勾選列表中顯示的所有模型。列表下方的那一行會告訴你勾選了多少個，以及其中有多少個被你的搜尋隱藏了。
- 點選「刪除所選模型」。UVR 會先問你，並告訴你會刪除哪些模型，以及清空回收站後能騰出多少空間。
這些檔案會移到回收站（Mac 上是廢紙簍），在你清空它之前，都可以從那裡找回模型。模型的別名也會隨之移除。你為它儲存的設定會保留，所以重新安裝時設定還在。一個 Demucs 模型由好幾個檔案組成，所以找回時要把隨它一起移走的檔案全部找回來。
如果被刪除的模型在某處被選用（比如在某個頁面上、作為輔助模型，或在 Ensemble 列表中），這個選擇會被清除。
勾選只在當下有效。離開這個頁面或關閉「設定指南」，勾選就會清除。
注意：從 UVR5 匯入、並且在同一個磁碟上的模型是與 UVR5 共享的。在這裡刪除它，只會把它從 UVR6 中移除，UVR5 中仍會保留，也不會騰出空間。
注意：沒有回收站的磁碟（比如 U 盤或網路驅動器）無法接收刪除的模型。UVR 會再問一次，然後才在那裡永久刪除它們，刪除後就無法找回了。
注意：UVR 正在處理時，或者正在下載或安裝模型時，都無法刪除模型。</translation>
    </message>
    <message>
      <source>Demucs</source>
      <translation>Demucs</translation>
    </message>
    <message>
      <source>Demucs and Apollo cards come in the next UVR update. Use the Manual tab for now.</source>
      <translation>後續版本將支援 Demucs 和 Apollo 模型卡。目前請使用「手動」選項卡。</translation>
    </message>
    <message>
      <source>Demucs models follow UVR's own rule: three stems or more use it, two stem models never do.</source>
      <translation>Demucs 按 UVR 規則處理，三軌及以上啟用，雙軌不啟用。</translation>
    </message>
    <message>
      <source>Demucs reads one "-" in a name as its checksum: rename the file to use at most one.</source>
      <translation>Demucs 將連字元識別為校驗標記，請將檔名中的連字元減至最多一個。</translation>
    </message>
    <message>
      <source>Demucs segment</source>
      <translation>Demucs 分段長度</translation>
    </message>
    <message>
      <source>Demucs split mode</source>
      <translation>Demucs 分段模式</translation>
    </message>
    <message>
      <source>Demucs splits a song into several stems, the separate parts such as vocals, drums, bass and other. When you pick just one of them, UVR also writes a second file with everything except that stem. There are two ways to make it:
- On: the default. The other stems Demucs made are added together.
- Off: the chosen stem is taken out of the song.</source>
      <translation>Demucs 將歌曲分離為人聲、鼓、貝斯等多個聲部。</translation>
    </message>
    <message>
      <source>Demucs works on the song in pieces, and this sets how much each piece overlaps the next. More overlap hides the joins better but takes longer. The default of 0.25 suits most music.</source>
      <translation>設定 Demucs 相鄰片段的重疊量。</translation>
    </message>
    <message>
      <source>Demucs works through a song in pieces, called segments, rather than all at once.
- Default: the length the model was made for.
- A number: the length in seconds, from 1 to 200. A smaller number needs less memory.
- Demucs v4 models always work in segments of this length. Demucs v3 models use it only when Split Mode, on the same page, is on. Demucs v1 and v2 models ignore it and use pieces of a fixed length when Split Mode is on.
If the graphics card runs out of memory, UVR offers to continue with a smaller segment.</source>
      <translation>Demucs 逐段處理歌曲，可在這裡設定分段長度。</translation>
    </message>
    <message>
      <source>Demucs works through a song in pieces, called segments. The pieces overlap so the joins between them cannot be heard. The value is the share of each segment that overlaps the next one, so 0.25 means a quarter.
- 0.25: the default, and right for most music.
- 0.5 to 0.99: smoother joins, but slower, and the improvement is small.
You can type any value from 0.001 to 0.999.</source>
      <translation>Demucs 逐段處理歌曲，相鄰片段重疊以平滑銜接。</translation>
    </message>
    <message>
      <source>Denoise Model</source>
      <translation>降噪模型</translation>
    </message>
    <message>
      <source>Denoise Model is selected, but {stem} is not installed. Using Standard denoise instead. The model is available in the Download Center under VR Architecture.</source>
      <translation>已選擇模型降噪，但未安裝 {stem}，改用標準降噪。</translation>
    </message>
    <message>
      <source>Denoise Output</source>
      <translation>輸出降噪</translation>
    </message>
    <message>
      <source>Denoise Output (MDX-Net)</source>
      <translation>輸出降噪（MDX-Net）</translation>
    </message>
    <message>
      <source>Denoise Recording (Historical)</source>
      <translation>老錄音降噪</translation>
    </message>
    <message>
      <source>Description</source>
      <translation>說明</translation>
    </message>
    <message>
      <source>Description Contributed By</source>
      <translation>說明貢獻者</translation>
    </message>
    <message>
      <source>Designed the official UVR logo, icon, banner, splash screen.</source>
      <translation>設計了 UVR 官方標誌、圖示、橫幅和啟動畫面。</translation>
    </message>
    <message>
      <source>Detailed</source>
      <translation>詳細</translation>
    </message>
    <message>
      <source>Details</source>
      <translation>詳情</translation>
    </message>
    <message>
      <source>Details or Delete Models</source>
      <translation>詳情或刪除模型</translation>
    </message>
    <message>
      <source>Detect Tempo</source>
      <translation>檢測速度</translation>
    </message>
    <message>
      <source>Detect Tempo (Audio to MIDI)</source>
      <translation>檢測速度（音訊轉 MIDI）</translation>
    </message>
    <message>
      <source>Detected Free Space: {free_gb} GB</source>
      <translation>可用空間 {free_gb} GB</translation>
    </message>
    <message>
      <source>Detected GPUs: {0}</source>
      <translation>檢測到的 GPU：{0}</translation>
    </message>
    <message>
      <source>Detected with {0}% confidence.</source>
      <translation>檢測置信度為 {0}%。</translation>
    </message>
    <message>
      <source>Detecting compute devices...</source>
      <translation>正在檢測計算裝置…</translation>
    </message>
    <message>
      <source>Detects the key and the tempo of both tracks and fills them in. You can still change any value: pick another key, type a BPM, or use the half and double buttons.</source>
      <translation>自動檢測並填寫兩條音軌的調性和速度，仍可手動修改。</translation>
    </message>
    <message>
      <source>Developed the original MDX-Net AI code.</source>
      <translation>開發了最初的 MDX-Net AI 程式碼。</translation>
    </message>
    <message>
      <source>Developed the original VR Architecture AI code.</source>
      <translation>開發了最初的 VR 架構 AI 程式碼。</translation>
    </message>
    <message>
      <source>Device and Performance</source>
      <translation>裝置與效能</translation>
    </message>
    <message>
      <source>Difference</source>
      <translation>差值</translation>
    </message>
    <message>
      <source>DilanBoskan</source>
      <translation>DilanBoskan</translation>
    </message>
    <message>
      <source>DirectML is a Windows feature that lets the models run on graphics cards that are not NVIDIA.
- It can't do every operation the models need, so parts of some models run on the processor (CPU) instead. SCNet and Bandit models run entirely on the processor.
- Inference Mode is always off under DirectML.
- Turn it off when a model gives silence or an error.
- In a version of UVR where DirectML is the only way to use the graphics card, this switch does nothing. Turn GPU Conversion off in Run Options instead.
The check box only appears in a version of UVR for Windows that includes DirectML.</source>
      <translation>DirectML 是 Windows 的計算介面，讓模型可在更多顯示卡上執行。</translation>
    </message>
    <message>
      <source>DirectML is incompatible with {m}. Defaulting to CPU.</source>
      <translation>DirectML 與 {m} 不相容，改用 CPU。</translation>
    </message>
    <message>
      <source>Do you want to continue anyway?</source>
      <translation>仍要繼續嗎？</translation>
    </message>
    <message>
      <source>Don't ask again</source>
      <translation>不再詢問</translation>
    </message>
    <message>
      <source>Don't show this again</source>
      <translation>不再顯示此訊息</translation>
    </message>
    <message>
      <source>Donate</source>
      <translation>捐贈</translation>
    </message>
    <message>
      <source>Done</source>
      <translation>完成</translation>
    </message>
    <message>
      <source>Done on the CPU.
</source>
      <translation>已在 CPU 上完成。
</translation>
    </message>
    <message>
      <source>Double click a cell to choose the file for that song by hand, or to clear it.</source>
      <translation>雙擊單元格可手動選擇或清除該歌曲的檔案。</translation>
    </message>
    <message>
      <source>Double click for 100%.</source>
      <translation>雙擊恢復為 100%。</translation>
    </message>
    <message>
      <source>Download</source>
      <translation>下載</translation>
    </message>
    <message>
      <source>Download Center</source>
      <translation>下載中心</translation>
    </message>
    <message>
      <source>Download Center Columns</source>
      <translation>下載中心列設定</translation>
    </message>
    <message>
      <source>Download Code</source>
      <translation>下載碼</translation>
    </message>
    <message>
      <source>Download Complete</source>
      <translation>下載完成</translation>
    </message>
    <message>
      <source>Download Failed</source>
      <translation>下載失敗</translation>
    </message>
    <message>
      <source>Download Link(s)</source>
      <translation>下載連結</translation>
    </message>
    <message>
      <source>Download More Models</source>
      <translation>下載更多模型</translation>
    </message>
    <message>
      <source>Download Stopped</source>
      <translation>下載已停止</translation>
    </message>
    <message>
      <source>Download Update in Application</source>
      <translation>在應用內下載更新</translation>
    </message>
    <message>
      <source>Download and Install</source>
      <translation>下載並安裝</translation>
    </message>
    <message>
      <source>Download in Progress</source>
      <translation>正在下載</translation>
    </message>
    <message>
      <source>Download stopped. {0} can be resumed later.</source>
      <translation>下載已停止。稍後可繼續下載 {0}。</translation>
    </message>
    <message>
      <source>Download {0} Model(s)</source>
      <translation>下載 {0} 個模型</translation>
    </message>
    <message>
      <source>Downloading Item</source>
      <translation>正在下載專案</translation>
    </message>
    <message>
      <source>Downloading Item 1/1...</source>
      <translation>正在下載第 1/1 項…</translation>
    </message>
    <message>
      <source>Downloading Update...</source>
      <translation>正在下載更新…</translation>
    </message>
    <message>
      <source>Downloading the Newest Version</source>
      <translation>正在下載最新版本</translation>
    </message>
    <message>
      <source>Downloading {display_name}...</source>
      <translation>正在下載 {display_name}…</translation>
    </message>
    <message>
      <source>Downloading {name}...</source>
      <translation>正在下載 {name}…</translation>
    </message>
    <message>
      <source>Downloading...</source>
      <translation>正在下載…</translation>
    </message>
    <message>
      <source>Downloads new versions of UVR by itself and installs them when you close UVR.</source>
      <translation>自動下載 UVR 的新版本，並在你關閉 UVR 時安裝。</translation>
    </message>
    <message>
      <source>Downloads the model's files, checks each one and installs the model. Stop pauses the download, and the next try goes on from where it stopped.</source>
      <translation>下載並逐一驗證檔案，然後安裝模型。停止後可續傳。</translation>
    </message>
    <message>
      <source>Drag and Drop</source>
      <translation>拖放</translation>
    </message>
    <message>
      <source>Drag up to give the console more room. To make the console smaller, make the window shorter.</source>
      <translation>向上拖動可擴大控制台。縮小視窗可減小控制台。</translation>
    </message>
    <message>
      <source>Draws the border of every box, button and field in a stronger color, so the edges of the controls are easy to see. The theme's other colors stay the same.</source>
      <translation>增強框線、按鈕和輸入框的邊緣對比度。</translation>
    </message>
    <message>
      <source>Drift: {drift_ppm:+.1f} ppm, corrected ({drift_anchors} anchors)</source>
      <translation>漂移 {drift_ppm:+.1f} ppm，已校正（{drift_anchors} 個錨點）</translation>
    </message>
    <message>
      <source>Drift: {drift_ppm:+.1f} ppm, not applied</source>
      <translation>漂移 {drift_ppm:+.1f} ppm，未應用</translation>
    </message>
    <message>
      <source>Drop audio files or a folder anywhere on the main window to process them. Drop a folder on the Select Output row to save your results there.</source>
      <translation>將音訊或資料夾拖到主視窗即可新增到處理列表。</translation>
    </message>
    <message>
      <source>Drop file here</source>
      <translation>將檔案拖到這裡</translation>
    </message>
    <message>
      <source>Drop songs into the AutoMashup window or click Add Songs. Remove takes a song out of the list, Clear takes them all out.</source>
      <translation>將歌曲拖入自動混搭視窗，或點選「新增歌曲」。移除只會從列表中移出歌曲。</translation>
    </message>
    <message>
      <source>Drop your songs here, or click Add Songs. The first song is the main track, the one that is remixed. You can make any other song the main track with its Main button.</source>
      <translation>將歌曲拖到此處，或點選「新增歌曲」。第一首為主軌。</translation>
    </message>
    <message>
      <source>DrumSep, with Aufr33.</source>
      <translation>與 Aufr33 合作開發 DrumSep。</translation>
    </message>
    <message>
      <source>Drums/No Drums</source>
      <translation>鼓 / 無鼓</translation>
    </message>
    <message>
      <source>E major</source>
      <translation>E 大調</translation>
    </message>
    <message>
      <source>E minor</source>
      <translation>E 小調</translation>
    </message>
    <message>
      <source>ENSEMBLE ALGORITHM</source>
      <translation>整合演算法</translation>
    </message>
    <message>
      <source>EQ Matching</source>
      <translation>均衡匹配</translation>
    </message>
    <message>
      <source>EQ Matching has to work out how the tone of Track B differs from Track A, and a vocal that only one of the tracks has gets in the way of that. There are two ways to measure it. Neither is the better one for every pair of tracks, so try the other when the first doesn't sound right.
- Best Matches: the default, and how EQ Matching has always worked. It measures the tone on the parts of the track where the two versions already match best.
- Whole Track: measures over every moment both tracks play. It also works out which of the two tracks holds the vocal, so the vocal doesn't throw the measurement off whichever track it is in.
If you're unsure, leave it at Best Matches.
Note: It has no effect when EQ Matching is Off.</source>
      <translation>「EQ 匹配」需要算出音軌 B 的音色與音軌 A 有什麼不同，而只有其中一條音軌裡才有的人聲會干擾這一點。測量方法有兩種。沒有哪一種對每一對音軌都是最好的，所以第一種聽起來不對時，就試試另一種。
- 最佳匹配：預設值，也是「EQ 匹配」一直以來的工作方式。它在兩個版本已經最吻合的那些部分上測量音色。
- 整條音軌：在兩條音軌同時發聲的每一刻都做測量。它還會判斷人聲在哪條音軌裡，這樣無論人聲在哪一條，都不會干擾測量。
不確定時，就保持「最佳匹配」。
注意：當「EQ 匹配」為「關」時，它不起作用。</translation>
    </message>
    <message>
      <source>EQ Method</source>
      <translation>EQ 方法</translation>
    </message>
    <message>
      <source>EQ Segment Length</source>
      <translation>均衡分段長度</translation>
    </message>
    <message>
      <source>EQ matching: {eq_match}</source>
      <translation>均衡匹配：{eq_match}</translation>
    </message>
    <message>
      <source>EQ matching: {eq_match}, {eq_fit}</source>
      <translation>EQ 匹配：{eq_match}，{eq_fit}</translation>
    </message>
    <message>
      <source>Each Create Remix and each Try Another adds a version. The two arrows take you back and forth, so you can compare them and save the ones you like.
- The line beside the arrows says which songs the version uses and whether it was saved.
- The last few versions open right away. An older one is rendered again first, which takes a moment. It comes back exactly as it was.
- The last 12 versions are kept until UVR closes. Only the ones you saved are on your disk.</source>
      <translation>每次建立混音或嘗試其他版本都會新增一個版本，可用箭頭來回切換。</translation>
    </message>
    <message>
      <source>Each channel</source>
      <translation>每個聲道</translation>
    </message>
    <message>
      <source>Each model gives its own version of every stem, and the algorithm decides how those versions become one. Each algorithm comes in two forms. Spectrum compares the versions by their frequency content, and Waveform compares the raw audio samples directly.
- Maximum: keeps the loudest version of each part of the sound. Fuller, but with more bleed, which is leftover sound from the other stem, such as traces of the music in the vocal.
- Minimum: keeps the quietest version. Cleaner, but it can sound thin or muffled.
- Median: keeps the middle value, so a mistake that only one model makes drops out. It needs three or more models. With two, it gives the same result as Average.
- Average: blends all versions equally. A safe, balanced choice.
For a stem pair, the first algorithm merges the first stem and the second merges the other. The default, Max Spectrum / Min Spectrum, aims for a full vocal and a clean instrumental.
Note: 4 Stem Ensemble and Multi-stem Ensemble use one algorithm for every stem.
Note for UVR5 users: Max Spec, Min Spec and Average are now called Maximum Spectrum, Minimum Spectrum and Average Waveform.</source>
      <translation>各模型分別生成分軌，演算法決定如何合併對應的分軌。</translation>
    </message>
    <message>
      <source>Each output file name includes the name of the model that made it, so the results of several models on one song sit side by side and you can tell them apart.
Note: It doesn't apply to ensembles (several models combined into one result).</source>
      <translation>在輸出檔名中包含模型名，方便區分。</translation>
    </message>
    <message>
      <source>Each part is first matched in loudness to the main track at that moment, then set this much lower or higher. It applies to every remix track. To change one track only, use the Level on its row in the AutoMashup window.
Note: Vocals are kept steady over the music on their own, so this matters most for the other kinds of track.</source>
      <translation>各聲部先匹配主軌相應位置的響度，再調整混入量。</translation>
    </message>
    <message>
      <source>Each processing method has its own set of options and models.
Choose the model associated with the selected processing method here.</source>
      <translation>每種處理方式都有獨立的選項和模型，請選擇對應的模型。</translation>
    </message>
    <message>
      <source>Each source is a folder (or a set of files) with one version of many songs, such as one model's outputs. The songs are matched across the sources by name, then every song is merged by the plan: stage by stage, each with its own algorithm.</source>
      <translation>每個來源是一個資料夾或一組檔案，包含多首歌曲的同一類版本。</translation>
    </message>
    <message>
      <source>Each time you click it, AutoMashup picks among the other parts that fit almost as well, so you get a new version that follows the same rules. The earlier versions are kept, and the two arrows beside the version number take you back and forth between them.
- A version that would come out the same as one you already have is skipped.
- When AutoMashup says it found no other version, change Remix Amount or Remix Verses, or add other songs.
- A saved version gets a number in its name, such as _(AutoMashup 2), and nothing is replaced.</source>
      <translation>每次點選都會從其他匹配度接近的片段中重新選擇。</translation>
    </message>
    <message>
      <source>Eb major</source>
      <translation>降 E 大調</translation>
    </message>
    <message>
      <source>Eb minor</source>
      <translation>降 E 小調</translation>
    </message>
    <message>
      <source>Edit Model Config</source>
      <translation>編輯模型配置</translation>
    </message>
    <message>
      <source>Edit Model Config, at the bottom of the model list, opens the Model Settings window for the chosen model. What you can change depends on the model's architecture:
- VR model: the model param file and the primary stem, which is the main stem the model produces.
- MDX-Net model: the N_FFT scale, the dimensions and the volume compensation.
- MDX23C, Roformer, SCNet or Bandit model: the yaml config and the model type.
- Demucs models have no settings to edit here.
Note: A wrong value shows up as silence, noise or an error. The page you downloaded the model from usually says what the model needs.</source>
      <translation>模型列表底部的「編輯模型配置」會開啟模型設定視窗。</translation>
    </message>
    <message>
      <source>Edit Model Config...</source>
      <translation>編輯模型配置…</translation>
    </message>
    <message>
      <source>Edit Model Param</source>
      <translation>編輯模型引數</translation>
    </message>
    <message>
      <source>Edit Model Param Stems</source>
      <translation>編輯模型分軌引數</translation>
    </message>
    <message>
      <source>Empty the input list</source>
      <translation>清空輸入列表</translation>
    </message>
    <message>
      <source>Emptying the {0} then frees {1}.</source>
      <translation>之後清空{0}，就能騰出 {1}。</translation>
    </message>
    <message>
      <source>Enable De-mudder</source>
      <translation>啟用去渾濁</translation>
    </message>
    <message>
      <source>Enable Help Hints</source>
      <translation>啟用幫助提示</translation>
    </message>
    <message>
      <source>Enable Limiter and Export</source>
      <translation>啟用限幅並匯出</translation>
    </message>
    <message>
      <source>Enable TTA</source>
      <translation>啟用 TTA 增強</translation>
    </message>
    <message>
      <source>Enable Vocal Split Mode</source>
      <translation>啟用人聲拆分模式</translation>
    </message>
    <message>
      <source>Enable Vocal Splitter</source>
      <translation>啟用人聲拆分</translation>
    </message>
    <message>
      <source>End the range at the playhead (O)</source>
      <translation>將播放位置設為終點（O）</translation>
    </message>
    <message>
      <source>Engine</source>
      <translation>引擎</translation>
    </message>
    <message>
      <source>Ensemble</source>
      <translation>整合</translation>
    </message>
    <message>
      <source>Ensemble Algorithm</source>
      <translation>整合演算法</translation>
    </message>
    <message>
      <source>Ensemble Mode</source>
      <translation>整合模式</translation>
    </message>
    <message>
      <source>Ensemble Mode - {model_basename} - Model {current_model_num}/{count}</source>
      <translation>整合模式 - {model_basename} - 模型 {current_model_num}/{count}</translation>
    </message>
    <message>
      <source>Ensemble Mode runs two or more models on the same song and merges their results, which usually sounds cleaner than any single model. Choose a stem pair, a way to merge and the models.</source>
      <translation>對同一首歌執行兩個或更多模型，再合併結果。</translation>
    </message>
    <message>
      <source>Ensemble Name</source>
      <translation>整合名稱</translation>
    </message>
    <message>
      <source>Ensemble Options</source>
      <translation>整合選項</translation>
    </message>
    <message>
      <source>Ensemble Options (Manual Ensemble)</source>
      <translation>整合選項（手動整合）</translation>
    </message>
    <message>
      <source>Ensemble Plan</source>
      <translation>整合方案</translation>
    </message>
    <message>
      <source>Ensemble Waveforms</source>
      <translation>合併波形</translation>
    </message>
    <message>
      <source>Ensemble workflow</source>
      <translation>整合使用流程</translation>
    </message>
    <message>
      <source>Ensemble: {0}</source>
      <translation>整合：{0}</translation>
    </message>
    <message>
      <source>Ensembles of Several Songs</source>
      <translation>多首歌曲整合</translation>
    </message>
    <message>
      <source>Ensembling outputs...</source>
      <translation>正在合併輸出…</translation>
    </message>
    <message>
      <source>Error</source>
      <translation>錯誤</translation>
    </message>
    <message>
      <source>Error Console</source>
      <translation>錯誤控制台</translation>
    </message>
    <message>
      <source>Error Loading the Following File</source>
      <translation>載入以下檔案時出錯</translation>
    </message>
    <message>
      <source>Error Log</source>
      <translation>錯誤日誌</translation>
    </message>
    <message>
      <source>Error Occurred</source>
      <translation>發生錯誤</translation>
    </message>
    <message>
      <source>Estimated inference passes: {0}x per file</source>
      <translation>預計每個檔案推理 {0} 次</translation>
    </message>
    <message>
      <source>Even after the overall shift, two tracks can drift apart and come back together during the song, for example after an edit or a tape transfer. Local Timing Correction measures the timing in short blocks and nudges each block of Track B into place.
- Automatic: the default. Corrects a wander of up to 15 ms.
- Manual Range: uses the Local Range you set, for timing that wanders more than that.
- Off: no block by block correction. Clock Drift Correction still applies if it is on.</source>
      <translation>整體對齊後，兩軌在部分位置仍可能發生偏移，區域性校正可改善同步。</translation>
    </message>
    <message>
      <source>Every Audio Tool that works on single files (Time Stretch, Change Pitch, Manual Ensemble, AutoMashup, Apollo Restore and the other model tools) takes its files from its own Select Audio row, under the tool's choices.
- Click Select Audio to choose one or more files, or drop files or a folder onto the row or onto the window while the tool is chosen.
- The single-file tools (Time Stretch, Change Pitch, Apollo Restore and the others) share one list, so you can send the same song through several tools without picking it again.
- Manual Ensemble keeps its own list, and AutoMashup keeps its own songs. Choosing files for one never changes the others.
- For the single-file tools, click the path to see your files with each one's waveform. There you can set In and Out points to process only part of a song, just like with Select Input.
- Your separations keep their own files in Select Input. Nothing you choose here changes them.
- AutoMashup takes the first file here as its main song and the rest as remix tracks.</source>
      <translation>支援單檔案輸入的音訊工具包括時間拉伸、變調、手動整合等。</translation>
    </message>
    <message>
      <source>Every VR model was trained with a parameter file, which describes how the sound is split into frequency bands.
- UVR picks the file by itself for the models it recognizes, and asks you for the others.
- To change it later, select the model on the Installed Models page of the Settings Guide and press Edit Model Config...
Note: VR6 models don't use a parameter file.</source>
      <translation>每個 VR 模型都有訓練時的引數檔案，描述音訊的處理方式。</translation>
    </message>
    <message>
      <source>Every library and program UVR uses is listed with its authors on the License page.</source>
      <translation>UVR 使用的所有庫和程式及其作者都列在「許可證」頁面上。</translation>
    </message>
    <message>
      <source>Every main action has a key. Ctrl+Return starts, Ctrl+O chooses your songs, Ctrl+1 to Ctrl+3 switch the workflow and F1 explains the selected control. Ctrl+/ opens the full list.</source>
      <translation>主要操作都有快捷鍵。Ctrl+Enter 開始，Ctrl+O 選擇歌曲。</translation>
    </message>
    <message>
      <source>Every model is built on one architecture, and UVR shows it beside the model's name. The architecture also decides which settings appear in the Advanced Controls, the drawer of extra options under the main controls.
- VR: the oldest family. It works on the spectrogram, which is a picture of the sound's frequencies over time, and it's light on memory.
- MDX-Net: the classic family of vocal and instrumental models.
- MDX23C, BS-Roformer, Mel-Band Roformer, SCNet and Bandit: newer networks that each come with a config file. The Roformers are among the cleanest models available today.
- Demucs: separates a song into drums, bass, other and vocals in one run.
- Apollo: restores audio damaged by lossy compression, the kind used by low bitrate MP3s. You'll find it in the Audio Tools, not in the model list.
Note: UVR reads the architecture from the model itself, never from its file name, so renaming a file doesn't change it.</source>
      <translation>每個模型都基於一種架構，顯示在模型名稱旁。</translation>
    </message>
    <message>
      <source>Every model published for UVR, in one table you can filter by model family and by what the model is for. Tick the models you want and press Download, and each one is saved directly into the right folder.</source>
      <translation>檢視已釋出的 UVR 模型，可按系列和用途篩選。</translation>
    </message>
    <message>
      <source>Every model runs on this computer's processor or graphics card. Nothing about your files is sent anywhere.
UVR only uses the internet for these:
- A short connection check when it starts.
- The list of models, and the models you download.
- Updates to the model information UVR keeps.
- The bulletin on the Additional Information page of the Help Guide.
- A check for a new version of UVR, and the update when you ask for it or have automatic updates on.
- The anonymous daily count, once a day. Count this copy turns it off.
Everything else works offline.</source>
      <translation>每個模型都在這臺電腦的處理器或顯示卡上執行。和你檔案有關的任何東西都不會發出去。
UVR 只在以下情況使用網路：
- 啟動時做一次簡短的連線檢查。
- 獲取模型列表，以及下載你選擇的模型。
- 更新 UVR 儲存的模型資訊。
- 「幫助指南」中「更多資訊」頁面上的公告。
- 檢查 UVR 是否有新版本，以及在你要求更新或開啟了自動更新時下載更新。
- 匿名每日計數，每天一次。取消勾選「統計這份副本」即可關閉。
其他一切都可以離線使用。</translation>
    </message>
    <message>
      <source>Every output goes into the folder its input file came from.
- The check box on the General page is labeled Save to Input Path. In the menu of the Select Output button it's called Use Input Folder.
- If UVR can't write to that folder, it uses your output folder instead, and the console tells you.</source>
      <translation>把每個結果儲存在對應輸入檔案所在的資料夾中。</translation>
    </message>
    <message>
      <source>Every part of every remix track gets a score for how well it sits on the main track: harmony, how busy it is, loudness, and sound. Only parts at or above this score are placed.
- Higher: fewer parts, but only the ones that fit really well.
- Lower: more parts, and more risk of clashing.
On Automatic, AutoMashup starts at 0.5. When that would leave a song you added out of the remix, it places the parts that fit best and tells you the songs do not fit closely.</source>
      <translation>根據混音軌各片段與主軌的匹配程度評分。</translation>
    </message>
    <message>
      <source>Every remix track is muted, so there is nothing to add to the main track. Unmute at least one remix track in the AutoMashup window.</source>
      <translation>所有混音軌均已靜音，請至少取消一條的靜音。</translation>
    </message>
    <message>
      <source>Every remix track is muted.</source>
      <translation>所有混音軌均已靜音。</translation>
    </message>
    <message>
      <source>Every remix track is silent, so there is nothing to add to the main track.</source>
      <translation>所有混音軌都沒有聲音，無法新增到主軌。</translation>
    </message>
    <message>
      <source>Every remix track is too far from the main track's tempo to stay on the beat. Choose songs with a closer tempo, or raise Max Tempo Change in Fine Tuning.</source>
      <translation>所有混音軌與主軌的速度差異過大，請選擇速度更接近的歌曲。</translation>
    </message>
    <message>
      <source>Every row in the Choose Model list and the Ensemble list has a star at its left.
- Click the star to add or remove a favorite. Clicking it doesn't choose the model.
- A filled star marks a favorite.
- In the Choose Model list, favorites sit at the top, above a line.
- Show Favorites Only, in the filter menu beside Choose Model, hides everything else.
- Right click a row for the same choices.
Note: A favorite stays with the model file, so giving the model a different display name (an alias) doesn't lose it.</source>
      <translation>點選模型列表或整合列表左側的星標可收藏或取消收藏。</translation>
    </message>
    <message>
      <source>Every setting will go back to its default.

Are you sure you want to continue?</source>
      <translation>所有設定都將恢復預設。確定繼續嗎？</translation>
    </message>
    <message>
      <source>Every setting will go back to its default. Your input files and your output folder stay as they are.

Are you sure you want to continue?</source>
      <translation>所有設定將恢復預設，輸入檔案和輸出資料夾保持不變。

確定繼續嗎？</translation>
    </message>
    <message>
      <source>Everything UVR5 has is already in UVR6. There is nothing to bring over.</source>
      <translation>UVR5 的內容已全部存在於 UVR6 中，無需遷移。</translation>
    </message>
    <message>
      <source>Existing Files</source>
      <translation>已有檔案</translation>
    </message>
    <message>
      <source>Export Clipped</source>
      <translation>允許削波匯出</translation>
    </message>
    <message>
      <source>Export Mix</source>
      <translation>匯出混音</translation>
    </message>
    <message>
      <source>Export Mix is available as soon as the new key is ready</source>
      <translation>新調性準備好後即可匯出混音</translation>
    </message>
    <message>
      <source>Export Mix...</source>
      <translation>匯出混音…</translation>
    </message>
    <message>
      <source>Export cancelled</source>
      <translation>已取消匯出</translation>
    </message>
    <message>
      <source>Export with Headroom</source>
      <translation>預留餘量匯出</translation>
    </message>
    <message>
      <source>Exporting the mix...</source>
      <translation>正在匯出混音…</translation>
    </message>
    <message>
      <source>Extra Large</source>
      <translation>特大</translation>
    </message>
    <message>
      <source>F major</source>
      <translation>F 大調</translation>
    </message>
    <message>
      <source>F minor</source>
      <translation>F 小調</translation>
    </message>
    <message>
      <source>F# major</source>
      <translation>升 F 大調</translation>
    </message>
    <message>
      <source>F# minor</source>
      <translation>升 F 小調</translation>
    </message>
    <message>
      <source>F1 opens the full explanation in the Help Guide.</source>
      <translation>按 F1 在幫助指南中檢視完整說明。</translation>
    </message>
    <message>
      <source>FFT Size</source>
      <translation>FFT 大小</translation>
    </message>
    <message>
      <source>FFmpeg</source>
      <translation>FFmpeg</translation>
    </message>
    <message>
      <source>FFmpeg Is Missing</source>
      <translation>缺少 FFmpeg</translation>
    </message>
    <message>
      <source>FFmpeg is a free tool UVR uses to open the less common file types and to save MP3s. If a file won't open, or an MP3 comes out as a WAV, FFmpeg is missing or UVR can't find it on the PATH, the list of folders your system searches for programs.</source>
      <translation>UVR 使用免費工具 FFmpeg 開啟其他格式並儲存 MP3。</translation>
    </message>
    <message>
      <source>FFmpeg is required for MP3 output and was not found: saved as WAV instead.</source>
      <translation>未找到 MP3 輸出所需的 FFmpeg，已改存為 WAV。</translation>
    </message>
    <message>
      <source>FLAC Compression Level</source>
      <translation>FLAC 壓縮級別</translation>
    </message>
    <message>
      <source>FLAC is lossless at every level, which means the audio comes back exactly the same. Only the file size and the time it takes to save the file change.
- 0: the fastest, with the largest files.
- 5: the default, a good middle ground.
- 8: the smallest files, and the slowest to save.
Note: It only applies when the output format is FLAC.</source>
      <translation>FLAC 的所有壓縮級別均為無損，解碼後的音訊完全相同。</translation>
    </message>
    <message>
      <source>Fade Length</source>
      <translation>淡化時長</translation>
    </message>
    <message>
      <source>Fast</source>
      <translation>快</translation>
    </message>
    <message>
      <source>Faster</source>
      <translation>快速</translation>
    </message>
    <message>
      <source>Faster and Finer keep the song's length the same, which UVR5 called Time Correction. Resample changes the pitch by changing the speed, so the length changes too.</source>
      <translation>快速和精細模式都保持原曲時長，相當於 UVR5 的時間校正。</translation>
    </message>
    <message>
      <source>Favorites</source>
      <translation>收藏夾</translation>
    </message>
    <message>
      <source>File Already Exists</source>
      <translation>檔案已存在</translation>
    </message>
    <message>
      <source>File already exists!</source>
      <translation>檔案已存在！</translation>
    </message>
    <message>
      <source>File {file_num}/{total_files} </source>
      <translation>檔案 {file_num}/{total_files} </translation>
    </message>
    <message>
      <source>File {file_num}/{total} </source>
      <translation>檔案 {file_num}/{total} </translation>
    </message>
    <message>
      <source>File {number} "{name}"{new_line}</source>
      <translation>檔案 {number}「{name}」{new_line}</translation>
    </message>
    <message>
      <source>Files</source>
      <translation>檔案</translation>
    </message>
    <message>
      <source>Files pair up by position: the first file in each list is processed together, then the second, and so on. Drop files or folders into the lists. Range... (or a double click) chooses the part of a file to process.</source>
      <translation>按列表位置配對，先處理兩邊的第一個檔案，再處理第二個，依此類推。</translation>
    </message>
    <message>
      <source>Files {file_num}/{total_files} </source>
      <translation>檔案 {file_num}/{total_files} </translation>
    </message>
    <message>
      <source>Fills in the highest frequencies that some VR models leave out, using a copy of the band just below them. Try it when a result sounds dull or muffled.</source>
      <translation>補回部分 VR 模型遺漏的極高頻。</translation>
    </message>
    <message>
      <source>Filter by name</source>
      <translation>按名稱篩選</translation>
    </message>
    <message>
      <source>Filter the model list</source>
      <translation>篩選模型列表</translation>
    </message>
    <message>
      <source>Filtering the Model List</source>
      <translation>如何篩選模型</translation>
    </message>
    <message>
      <source>Filters the Guide to the entries whose title or text contains every word</source>
      <translation>篩選標題或正文中包含所有關鍵詞的條目</translation>
    </message>
    <message>
      <source>Finding the key...</source>
      <translation>正在識別調性…</translation>
    </message>
    <message>
      <source>Fine</source>
      <translation>精細</translation>
    </message>
    <message>
      <source>Fine Tuning</source>
      <translation>微調</translation>
    </message>
    <message>
      <source>Fine Tuning is for when you want to turn the knobs yourself.
- While it is open, each song's row also shows its kind of track, its key and its tempo. Each remix track also shows M, S and Level.
- Every number starts on Automatic: AutoMashup picks the value from its analysis of your songs.
- To set a number yourself, open its list and pick a value, or type the number. Automatic is the first choice in the list.
- Once a remix is made, a box on Automatic also shows the value that remix was made with, such as Automatic (12%).
- Matching: how far a song may be changed to fit, and how well a part has to fit.
- Layering: how loud the parts are, how much the main track makes room, how much low end is cut, and whether the remix tracks' drums are used.
- Flow: how parts fade in and out, and whether a song's phrases stay in order.
A change applies to the next remix you create. The versions you already made stay as they are.
- The bar says Changed when a setting is not on its default.
- Reset Fine Tuning puts the Matching, Layering and Flow settings back to their defaults.</source>
      <translation>開啟微調後可手動調整各項引數。</translation>
    </message>
    <message>
      <source>Finer</source>
      <translation>更精細</translation>
    </message>
    <message>
      <source>Finer doesn't use this option. It works with Faster only.</source>
      <translation>此選項僅適用於快速模式，更精細模式會忽略它。</translation>
    </message>
    <message>
      <source>Finished Results</source>
      <translation>處理結果</translation>
    </message>
    <message>
      <source>Flow</source>
      <translation>銜接</translation>
    </message>
    <message>
      <source>Folder Not Writable</source>
      <translation>資料夾不可寫</translation>
    </message>
    <message>
      <source>Font</source>
      <translation>字型</translation>
    </message>
    <message>
      <source>For MDX23C and Roformer models that make several stems. When you pick one stem, this makes the second file by adding the model's other stems together, instead of taking the chosen stem out of the song. On by default.</source>
      <translation>適用於多分軌 MDX23C 和 Roformer 模型選擇單條分軌時。</translation>
    </message>
    <message>
      <source>For a vocal or an instrumental, pick a model made for that job. For drums, bass and the rest, pick a Multi-Stem model. For the cleanest result, run an Ensemble, which combines two or three models.</source>
      <translation>提取人聲或伴奏時請選擇對應的專用模型。提取鼓、貝斯等可使用多分軌模型。</translation>
    </message>
    <message>
      <source>Forgets the settings you gave for models UVR did not recognize, so UVR asks you again. Use it when a wrong answer left a model giving silence, noise or an error.</source>
      <translation>清除為未識別模型手動填寫的設定，下次使用時會重新詢問。</translation>
    </message>
    <message>
      <source>Formants are the resonances that give a voice or an instrument its character. A plain pitch shift moves them along with the pitch, and that's what makes a voice shifted up sound like a smaller person, or shifted down a larger one.
- On: the formants stay where they are, so a shift of a few semitones still sounds natural.
- Off: the default.
Note: It only matters when the pitch changes. It has no effect on a tempo change alone.</source>
      <translation>共振峰決定人聲和樂器的音色。保持共振峰可減少移調時的音色變化。</translation>
    </message>
    <message>
      <source>Formants are the resonances that give a voice or an instrument its character. A plain pitch shift moves them with the pitch. That's what makes a voice shifted up sound like a smaller person, and shifted down a larger one. Change Pitch and AutoMashup each have their own.
- On: the formants stay where they are. Good for vocals.
- Off: the default, the sound UVR has always made.
Note: It only matters when the pitch or key changes. In Change Pitch it does nothing with Quality set to Resample.</source>
      <translation>共振峰是人聲和樂器特有的共鳴。保留它有助於保持原本音色。</translation>
    </message>
    <message>
      <source>FoxJoy</source>
      <translation>FoxJoy</translation>
    </message>
    <message>
      <source>From Hugging Face</source>
      <translation>來自 Hugging Face</translation>
    </message>
    <message>
      <source>From Hugging Face or Manual</source>
      <translation>通過 Hugging Face 或手動安裝</translation>
    </message>
    <message>
      <source>From {0}</source>
      <translation>來自 {0}</translation>
    </message>
    <message>
      <source>Full</source>
      <translation>完整</translation>
    </message>
    <message>
      <source>Full Application Settings</source>
      <translation>完整應用設定</translation>
    </message>
    <message>
      <source>Full Mix</source>
      <translation>完整混音</translation>
    </message>
    <message>
      <source>Full Track</source>
      <translation>整條音軌</translation>
    </message>
    <message>
      <source>Full scale is the loudest level a digital file can hold. Matching the loudness of a finished track usually pushes some peaks past it, which would clip, meaning those peaks get cut off and distort. Matchering's limiter brings them back under full scale.
- On: the default, and what earlier versions always did. The result is as loud as the reference and doesn't clip.
- Off: the result keeps its full dynamics and isn't limited. Use this when you want to limit or master it yourself. Normalize Result then decides how loud it is.</source>
      <translation>滿刻度是數字音訊的電平上限，匹配響度時應注意峰值。</translation>
    </message>
    <message>
      <source>Full scale is the loudest level a normal audio file can hold. A separated stem can come out louder than that.
- Float WAV (32 or 64 bit) and MP3: keep the peaks above full scale as they are.
- PCM WAV and FLAC: can't hold them. The peaks are cut off (clipped), which can sound distorted.
When a file was clipped, the console names it and says by how much. To avoid clipping, choose a float WAV type, or turn on the Limiter or Normalize Output.</source>
      <translation>普通音訊檔案的電平有上限。分軌超出滿刻度時可能削波。</translation>
    </message>
    <message>
      <source>G major</source>
      <translation>G 大調</translation>
    </message>
    <message>
      <source>G minor</source>
      <translation>G 小調</translation>
    </message>
    <message>
      <source>G# major</source>
      <translation>升 G 大調</translation>
    </message>
    <message>
      <source>G# minor</source>
      <translation>升 G 小調</translation>
    </message>
    <message>
      <source>GPU</source>
      <translation>GPU</translation>
    </message>
    <message>
      <source>GPU Compatibility Issue</source>
      <translation>GPU 相容性問題</translation>
    </message>
    <message>
      <source>GPU Conversion</source>
      <translation>GPU 加速處理</translation>
    </message>
    <message>
      <source>GPU Conversion Is Grayed Out</source>
      <translation>GPU 加速不可用</translation>
    </message>
    <message>
      <source>GPU Conversion is grayed out when this copy of UVR found no graphics card it can use. UVR still works. It runs on the processor (CPU), which is slower.
Each kind of graphics card needs the version of UVR made for it:
- NVIDIA: the regular version of UVR. The RTX 50 series has its own installer. If you have the right version and it's still grayed out, update the card's driver and restart UVR.
- AMD Radeon: the AMD version for the RX 7000 and RX 9000 series, and the DirectML version for older cards. The AMD version can also use RX 5000 and RX 6000 cards, but that's experimental.
- Intel: the DirectML version.
The DirectML version needs Windows 10 version 2004 or newer, or Windows 11. On an older Windows, UVR tells you when it opens and uses the processor.
If your version doesn't match your card, get the installer that does from the UVR GitHub page and run it. The link is on the Resources page of the Help Guide.
If you run UVR from its source code, install the PyTorch build for your card from the requirements folder instead: CUDA for NVIDIA, ROCm for AMD, or DirectML on Windows.
The Device and Performance section of the General page shows what was detected.</source>
      <translation>如果這份 UVR 沒有找到可用的顯示卡，「GPU 加速」就會變灰。UVR 仍然可以使用，只是改在處理器（CPU）上執行，速度會慢一些。
每種顯示卡都需要專為它製作的 UVR 版本：
- NVIDIA：普通版 UVR。RTX 50 系列有自己的安裝程式。如果你裝的版本沒錯，它卻還是變灰，請更新顯示卡驅動程式並重啟 UVR。
- AMD Radeon：RX 7000 和 RX 9000 系列用 AMD 版，較老的顯示卡用 DirectML 版。AMD 版也能使用 RX 5000 和 RX 6000 系列顯示卡，但這還在實驗階段。
- Intel：DirectML 版。
DirectML 版需要 Windows 10 版本 2004 或更新版本，或者 Windows 11。在更舊的 Windows 上，UVR 開啟時會告訴你，並改用處理器。
如果你的版本和顯示卡不匹配，請到 UVR 的 GitHub 頁面下載對應的安裝程式並執行。連結在「幫助指南」的「資源」頁面。
如果你是從原始碼執行 UVR，請改為從 requirements 資料夾安裝適合你顯示卡的 PyTorch 版本：NVIDIA 用 CUDA，AMD 用 ROCm，或者在 Windows 上用 DirectML。
「一般」頁面的「裝置與效能」部分會顯示檢測到了什麼。</translation>
    </message>
    <message>
      <source>GPU Device</source>
      <translation>GPU 裝置</translation>
    </message>
    <message>
      <source>GPU Out of Memory</source>
      <translation>視訊記憶體不足</translation>
    </message>
    <message>
      <source>GPU Safe Mode</source>
      <translation>GPU 安全模式</translation>
    </message>
    <message>
      <source>GPU Safe Mode is for a computer whose screen goes black, freezes or restarts while UVR is working, and for a graphics card with little memory.
What it does when it's on:
- One piece at a time. The batch size, which is how many pieces of the song a model works on at once, is set to one, whatever the performance profile says.
- A memory limit. The run uses no more of the card's memory than was free when it began. Without the limit, Windows lets a full card borrow the computer's own memory, which is very slow and can freeze the screen. With the limit, UVR knows the card is full and deals with it, as GPU Out of Memory describes.
- A rest between pieces. After each piece the card rests for about a quarter of the time the piece took, so it isn't at full load for minutes on end.
The choices:
- Auto (Recommended): only the memory limit is on, and only for an NVIDIA card on Windows or an NVIDIA card with about 4 GB of memory or less. After a run on the graphics card that did not finish (the screen went black, the computer restarted, or UVR was closed by force), UVR turns all three on for the next runs and the console tells you.
- On: always on.
- Off: never on. Choosing Off also makes UVR forget a run that did not finish, so Auto starts fresh afterwards.
Please Note:
- It never changes the sound. It only costs time, roughly a quarter more.
- It can't repair a failing power supply or a faulty driver. It lowers the load so those problems are less likely to show.
- It covers Separation and Ensemble runs on the graphics card. The Audio Tools are not covered.
- The Process Log says for every run whether Safe Mode was on and why.</source>
      <translation>若處理時黑屏、宕機或重啟，可嘗試 GPU 安全模式。</translation>
    </message>
    <message>
      <source>GPU Safe Mode is on for this run. Processing will take longer.</source>
      <translation>本次執行啟用了 GPU 安全模式，耗時會更長。</translation>
    </message>
    <message>
      <source>GPU found: {0}.</source>
      <translation>找到 GPU：{0}。</translation>
    </message>
    <message>
      <source>GPU memory is low. Processing one chunk at a time.</source>
      <translation>視訊記憶體不足，將逐塊處理。</translation>
    </message>
    <message>
      <source>GUIDANCE SCALE</source>
      <translation>引導強度</translation>
    </message>
    <message>
      <source>Gabox</source>
      <translation>Gabox</translation>
    </message>
    <message>
      <source>General</source>
      <translation>一般</translation>
    </message>
    <message>
      <source>General Menu</source>
      <translation>一般選單</translation>
    </message>
    <message>
      <source>General Process Settings</source>
      <translation>一般處理設定</translation>
    </message>
    <message>
      <source>Generate Model Folder</source>
      <translation>建立模型資料夾</translation>
    </message>
    <message>
      <source>Generate Model Folders</source>
      <translation>建立模型資料夾</translation>
    </message>
    <message>
      <source>Get This Model</source>
      <translation>獲取此模型</translation>
    </message>
    <message>
      <source>Getting Started</source>
      <translation>快速入門</translation>
    </message>
    <message>
      <source>Getting models: the Download Center, and installing a model file by hand.</source>
      <translation>可在下載中心獲取模型，或手動安裝本地檔案。</translation>
    </message>
    <message>
      <source>Getting things ready</source>
      <translation>正在準備</translation>
    </message>
    <message>
      <source>GiantAILab</source>
      <translation>GiantAILab</translation>
    </message>
    <message>
      <source>Give the model your own name: letters, digits, spaces and hyphens, up to 25 characters (20 for Apollo models). The file keeps its name.</source>
      <translation>自訂模型名稱，可用字母、數字、空格和連字元，最多 25 個字元。</translation>
    </message>
    <message>
      <source>Gives one file the phase of another, mostly in the higher frequencies, while keeping its own levels. Use it to repair a stem (one separated part, such as the vocals) that sounds hollow or no longer lines up with its original mix.</source>
      <translation>將參考音訊的相位應用到目標音訊，主要影響高頻。</translation>
    </message>
    <message>
      <source>Global</source>
      <translation>全域性</translation>
    </message>
    <message>
      <source>Global offset: {offset}</source>
      <translation>全域性偏移：{offset}</translation>
    </message>
    <message>
      <source>Global offset: {offset}, peak {prominence:.1f}x</source>
      <translation>全域性偏移：{offset}，峰值 {prominence:.1f} 倍</translation>
    </message>
    <message>
      <source>Goes easy on the graphics card: it works on one piece of the song at a time, never uses more memory than the card has free, and rests briefly between pieces. It's slower and the sound is the same. On Auto, UVR turns it on by itself after a run that did not finish.</source>
      <translation>每次只處理一個片段，降低顯示卡負擔。</translation>
    </message>
    <message>
      <source>Goes to the previous or the next version of the remix. The last 12 versions are kept until UVR closes.</source>
      <translation>切換到上一個或下一個混音版本。保留最近 12 個版本。</translation>
    </message>
    <message>
      <source>Google Drive did not offer {name} for download (the file may be private, removed or over quota)</source>
      <translation>Google 雲端硬碟未提供 {name} 下載，檔案可能未公開、已移除或受到限制。</translation>
    </message>
    <message>
      <source>Google Drive offered {name} from an address UVR does not accept ({why}).</source>
      <translation>Google 雲端硬碟為 {name} 提供的地址不符合要求（{why}）。</translation>
    </message>
    <message>
      <source>Google Drive offered {name} from an address that is not secure, so UVR did not download it.</source>
      <translation>Google 雲端硬碟為 {name} 提供的地址不安全，未下載。</translation>
    </message>
    <message>
      <source>Graphics Card Stopped Responding</source>
      <translation>顯示卡停止響應</translation>
    </message>
    <message>
      <source>Guidance Scale (AudioSR)</source>
      <translation>引導強度（AudioSR）</translation>
    </message>
    <message>
      <source>Guidance Scale (UniverSR)</source>
      <translation>引導強度（UniverSR）</translation>
    </message>
    <message>
      <source>Guidance steers the generated sound toward your recording. It runs the model twice for each pass, so it doubles the time. You can set from 0 to 10.
- 0: guidance off. The fastest.
- 1.5: the default, and the setting the authors use. Keep it if you are unsure.
- Higher: follows your recording more closely.</source>
      <translation>引導可讓生成的聲音更接近原錄音，但需執行兩次模型。</translation>
    </message>
    <message>
      <source>Guidance steers the generated sound toward your recording. It runs the model twice for each step and combines the two results using this value as the weight. You can set from 0 to 20.
- 1: guidance off, so the model runs once per step. The fastest.
- 3.5: the default, and the setting the authors use. Keep it if you are unsure.
- Higher: a sharper result that can exaggerate the generated high frequencies.</source>
      <translation>引導可使生成的聲音貼近原錄音，需執行兩次模型。</translation>
    </message>
    <message>
      <source>Guide</source>
      <translation>指南</translation>
    </message>
    <message>
      <source>HIGH CUTOFF (HZ)</source>
      <translation>高頻截止點（Hz）</translation>
    </message>
    <message>
      <source>HISTORICAL DENOISER</source>
      <translation>老錄音降噪</translation>
    </message>
    <message>
      <source>Half Time and Double Time</source>
      <translation>半速和倍速</translation>
    </message>
    <message>
      <source>Halting process, please wait...</source>
      <translation>正在停止處理，請稍候…</translation>
    </message>
    <message>
      <source>Headroom and Clipping</source>
      <translation>電平餘量與削波</translation>
    </message>
    <message>
      <source>Hear the remix or the main track alone</source>
      <translation>試聽混音或單獨播放主軌</translation>
    </message>
    <message>
      <source>Help Guide</source>
      <translation>幫助指南</translation>
    </message>
    <message>
      <source>Help Hints</source>
      <translation>幫助提示</translation>
    </message>
    <message>
      <source>Help for the focused control</source>
      <translation>檢視當前控制元件的幫助</translation>
    </message>
    <message>
      <source>Help pages</source>
      <translation>幫助頁面</translation>
    </message>
    <message>
      <source>Here's what happens when you drop files in each place:
- Anywhere on the main window: the dropped files or folders replace your current list of songs. In Audio Tools they go to the chosen tool's own Select Audio list instead.
- Input Manager: the dropped files are added to the list.
- Select Output row: the dropped folder becomes the output folder.
- The two file rows of the audio tools that work on two files: each row takes one dropped file.
- Batch Dual Processing window: its lists take files or folders.</source>
      <translation>檔案拖入主視窗會加入輸入列表，拖到相應工具區域則交給該工具處理。</translation>
    </message>
    <message>
      <source>Hide the stems of {0}</source>
      <translation>隱藏 {0} 的分軌</translation>
    </message>
    <message>
      <source>High</source>
      <translation>高</translation>
    </message>
    <message>
      <source>High Cutoff (Hz)</source>
      <translation>高頻截止點（Hz）</translation>
    </message>
    <message>
      <source>High contrast outlines</source>
      <translation>高對比度輪廓</translation>
    </message>
    <message>
      <source>High-End Process</source>
      <translation>高頻補償</translation>
    </message>
    <message>
      <source>High-End Process (VR)</source>
      <translation>高頻補償（VR）</translation>
    </message>
    <message>
      <source>Holds every setting in UVR, organized on pages. It also has the logs of your runs, your installed models and the Download Center.</source>
      <translation>分頁管理全部設定，也可檢視執行日誌。</translation>
    </message>
    <message>
      <source>Holds the Manual Ensemble tool's one optional switch, Ensemble Waveforms. It merges your files by comparing their raw audio samples instead of their frequency content.</source>
      <translation>手動整合可選擇按波形合併。</translation>
    </message>
    <message>
      <source>Hop Length</source>
      <translation>幀移</translation>
    </message>
    <message>
      <source>Hop Length (VR6)</source>
      <translation>幀移（VR6）</translation>
    </message>
    <message>
      <source>Hop Size</source>
      <translation>步長</translation>
    </message>
    <message>
      <source>How AudioSR handles a stereo file. Each channel processes left and right separately. Mid and side processes what the two channels share and what differs between them, which keeps the stereo picture intact.</source>
      <translation>設定 AudioSR 的立體聲處理方式。分聲道模式分別處理左右聲道。</translation>
    </message>
    <message>
      <source>How EQ Matching measures the tone difference between the two tracks. Try the other choice when the result doesn't cancel well or the tone sounds off.</source>
      <translation>「EQ 匹配」測量兩條音軌之間音色差異的方式。如果結果抵消得不好，或者音色聽起來不對，就試試另一個選項。</translation>
    </message>
    <message>
      <source>How Rubber Band changes the sound. Faster is quick, and the default for Time Stretch. Finer sounds cleaner but takes longer, and is the default for AutoMashup.</source>
      <translation>選擇 Rubber Band 處理方式。時間拉伸預設使用快速模式。</translation>
    </message>
    <message>
      <source>How Rubber Band finds the start of each note. Compound is the default. Works with Faster only.</source>
      <translation>設定 Rubber Band 識別音符起點的方法，預設使用複合模式。</translation>
    </message>
    <message>
      <source>How Track B's volume is matched to Track A's. Automatic sets one volume for the whole track, Adaptive follows changes as the track plays, Manual uses a gain you set, and None leaves it alone.</source>
      <translation>讓 B 軌音量匹配 A 軌。自動模式為整軌設定統一增益。</translation>
    </message>
    <message>
      <source>How UVR finds the overall time difference between the two tracks. Automatic tries two methods and keeps the clearer answer. Off assumes the tracks already start together.</source>
      <translation>估算兩軌整體時間差。自動模式會比較兩種方法。</translation>
    </message>
    <message>
      <source>How UniverSR moves from one step to the next while it builds the high frequencies. The default is Midpoint, Euler is faster but rougher, and RK4 is slower but more accurate.</source>
      <translation>設定 UniverSR 生成高頻時每一步的計算方法。</translation>
    </message>
    <message>
      <source>How big a piece of the song the model works on at a time, also known as the chunk size. Bigger can sound slightly better and needs more memory. Leave it on Default unless the graphics card runs out of memory.</source>
      <translation>模型每次處理的片段大小，也稱分塊大小。</translation>
    </message>
    <message>
      <source>How carefully Track B is lined up with Track A. Quick fixes the overall timing, polarity and volume, Standard also follows timing that drifts, and Precise adds tone matching for the cleanest cancellation.</source>
      <translation>選擇 B 軌與 A 軌的對齊精度。快速模式校正整體時間和極性等。</translation>
    </message>
    <message>
      <source>How closely AudioSR follows your recording while it generates. The default is 3.5, and 1 turns guidance off. Higher values follow it harder and can sound harsh.</source>
      <translation>控制 AudioSR 生成結果與原音的接近程度，預設 3.5。</translation>
    </message>
    <message>
      <source>How closely Matchering follows the small bumps and dips in the reference's tone. Standard is the default.</source>
      <translation>控制 Matchering 對參考音色細微起伏的跟隨程度。</translation>
    </message>
    <message>
      <source>How closely the new high frequencies follow your recording. The default is 1.5. Setting it to 0 turns guidance off and halves the time each step takes.</source>
      <translation>控制新高頻與原錄音的接近程度，預設 1.5。</translation>
    </message>
    <message>
      <source>How easily Post-Process decides a passage has no vocals. A lower value cleans more passages but risks cutting quiet vocals. A higher value is gentler. The default is 0.2.</source>
      <translation>決定後處理如何判定無人聲段落。值越小，清理範圍越大。</translation>
    </message>
    <message>
      <source>How far a remix track may be moved to fit the main track's key, in semitones. Automatic is the default: up to 2. Used with Match Key on.</source>
      <translation>混音軌為匹配主軌調性可移動的最大半音數。</translation>
    </message>
    <message>
      <source>How far the Spectrum merge moves from one slice of sound to the next, as a share of the FFT Size. FFT / 2 is the usual value. Smaller steps take longer and rarely sound different.</source>
      <translation>頻譜合併時相鄰分析視窗的移動比例。</translation>
    </message>
    <message>
      <source>How far the main track dips under a placed part, in dB. Automatic is the default: -3.5 dB, and less under a vocal. 0 dB means no dip.</source>
      <translation>疊加聲部時主軌降低的分貝數，預設自動。</translation>
    </message>
    <message>
      <source>How far to move the pitch, in semitones (one piano key each). Positive raises it, negative lowers it, and 12 is one octave.</source>
      <translation>移調半音數。正值升調，負值降調。</translation>
    </message>
    <message>
      <source>How far, in milliseconds, each short piece of Track B may be nudged when Local Timing Correction is set to Manual Range. Raise it when the timing wanders a lot.</source>
      <translation>區域性時間校正時 B 軌各段可移動的最大毫秒數。</translation>
    </message>
    <message>
      <source>How fast Matchering's limiter lets the level come back up after a loud peak. Standard is the default. Only used while Use Limiter is on.</source>
      <translation>控制 Matchering 限幅器在峰值後恢復電平的速度。</translation>
    </message>
    <message>
      <source>How fast the track plays. 1.0 leaves it as it is, 0.75 plays it at three quarters speed and 2.0 twice as fast. The pitch stays the same.</source>
      <translation>播放速率。1.0 為原速，0.75 為原速的四分之三。</translation>
    </message>
    <message>
      <source>How long a placed part takes to fade in and out, in bars. Automatic is the default: 1 bar.</source>
      <translation>聲部淡入淡出的時長，以小節計，預設自動。</translation>
    </message>
    <message>
      <source>How long each placed part is, in bars. 8 bars suits most songs.</source>
      <translation>每個聲部持續的小節數。多數歌曲適用 8 小節。</translation>
    </message>
    <message>
      <source>How long each stretch of the track is when EQ Matching is Segmented. Shorter stretches follow tone changes more closely, longer ones give a steadier correction.</source>
      <translation>分段均衡匹配時每段的長度。</translation>
    </message>
    <message>
      <source>How loud the output files are, how they are named and tagged, which input files UVR reads, and what happens when a file already exists.</source>
      <translation>設定輸出響度、命名、標籤和輸入檔案等。</translation>
    </message>
    <message>
      <source>How loud the placed parts are against the main track, in dB. Automatic is the default: -2 dB.</source>
      <translation>新增聲部相對主軌的電平，單位為 dB，預設自動。</translation>
    </message>
    <message>
      <source>How loud this remix track's parts are, from -12 dB to +6 dB. 0 dB is the level AutoMashup chooses. Double click for 0 dB.</source>
      <translation>調整此混音軌的音量，範圍為 -12 至 +6 dB。0 dB 保持自動設定值。</translation>
    </message>
    <message>
      <source>How many chunks of the song the model works on at the same time. A higher number can be a little faster and uses more memory, and the sound never changes. The performance profile sets it unless you choose Custom.</source>
      <translation>同時處理的分塊數。增大可加快處理，但佔用更多記憶體。</translation>
    </message>
    <message>
      <source>How many overlapping chunks cover each part of the song. A higher number hides the joins between chunks better and takes longer. The default is 2.</source>
      <translation>同一位置被多少個分塊覆蓋。值越高，接縫越不明顯。</translation>
    </message>
    <message>
      <source>How many parts can play at once in a chorus or drop, each from a different song.</source>
      <translation>副歌或高潮中可同時播放的不同歌曲聲部數量。</translation>
    </message>
    <message>
      <source>How many pieces of the song a VR model works on at the same time. A higher number can be a little faster and uses more memory, and the sound never changes. The performance profile sets it unless you choose Custom.</source>
      <translation>VR 模型同時處理的片段數。增大可能更快，但需要更多記憶體。</translation>
    </message>
    <message>
      <source>How many seconds of audio Apollo restores at a time. Larger chunks can sound smoother but use more memory, so lower it if you run out of memory.</source>
      <translation>Apollo 每次修復的秒數。較長分塊可讓聲音更連貫。</translation>
    </message>
    <message>
      <source>How many seconds of each track Sample Mode processes.</source>
      <translation>試聽模式下每條音軌處理的秒數。</translation>
    </message>
    <message>
      <source>How many seconds of the song Demucs works on at a time. Smaller pieces use less graphics card memory. Leave it on Default unless the graphics card runs out of memory.</source>
      <translation>Demucs 每次處理的秒數。縮短可減少視訊記憶體佔用。</translation>
    </message>
    <message>
      <source>How many seconds the song is moved for each BigShifts pass. The default of one second works well, and there is rarely a reason to change it.</source>
      <translation>每次 BigShifts 處理移動的秒數，預設 1 秒。</translation>
    </message>
    <message>
      <source>How many shifted runs BigShifts averages. Each pass is a full run of the model, so 3 passes take about three times as long as 1. The default is 3, and 1 is a plain run with no shift.</source>
      <translation>BigShifts 取平均的次數。每次都需完整執行模型。</translation>
    </message>
    <message>
      <source>How many steps AudioSR takes to build the result. The default is 50. Doubling the steps roughly doubles the time.</source>
      <translation>AudioSR 生成結果所需步數，預設 50 步。</translation>
    </message>
    <message>
      <source>How many steps UniverSR takes to build the new high frequencies. The default is 4. More steps take longer and change the result only a little.</source>
      <translation>UniverSR 生成高頻的步數，預設 4 步。</translation>
    </message>
    <message>
      <source>How many times the model will run on each file with your current TTA, Shift Averaging, BigShifts and Left and Right Separately settings. A plain run is 1, so this is roughly how many times longer the separation will take.</source>
      <translation>按你當前的 TTA、「移位平均」、BigShifts 和「左右聲道分開」設定，模型會對每個檔案執行多少次。普通執行是 1 次，所以這個數字大致就是分離耗時的倍數。</translation>
    </message>
    <message>
      <source>How much a remix track may be sped up or slowed down to match the main track, in percent. Automatic is the default.</source>
      <translation>混音軌為匹配主軌速度允許加速或減速的最大百分比。</translation>
    </message>
    <message>
      <source>How much of the main track gets new parts. Light changes a few choruses, Full changes nearly all of them.</source>
      <translation>控制主軌中加入新聲部的範圍。輕度只更改部分副歌。</translation>
    </message>
    <message>
      <source>How much of the reference's tone the target takes on, from 0 to 100%. 100% is the full match, the default.</source>
      <translation>目標採用參考音色的比例，範圍為 0 至 100%。</translation>
    </message>
    <message>
      <source>How much the chunks Apollo works on overlap each other. Higher values hide the joins between chunks better but take longer.</source>
      <translation>Apollo 相鄰分塊重疊的程度。重疊越多，接縫越不明顯。</translation>
    </message>
    <message>
      <source>How much the pieces of the song overlap when an original MDX-Net model joins them back together. A higher value hides the joins better and takes longer. Default suits most songs.</source>
      <translation>原版 MDX-Net 重新拼接片段時的重疊量。</translation>
    </message>
    <message>
      <source>How precisely Track B is moved when it needs to shift by less than one sample. Standard is quick, High is the usual choice, and Best is the slowest and most exact.</source>
      <translation>小於一個取樣點的時間偏差所用的 B 軌移動精度。</translation>
    </message>
    <message>
      <source>How sharp the attacks of notes stay. 5 is the default. Lower is smoother, 6 is the sharpest. Works with Faster only.</source>
      <translation>控制起音的銳度。預設 5，越低越柔和，6 最銳利。</translation>
    </message>
    <message>
      <source>How strong the phase swap is. Higher values take more of the reference's phase above the Low Cutoff.</source>
      <translation>相位交換的強度。數值越大，「低截止頻率」以上的部分就會採用越多參考檔案的相位。</translation>
    </message>
    <message>
      <source>How strongly a VR model pulls the vocals out of the song, from -100 to 100. Raise it when bits of vocals are left in the instrumental, and lower it when the instrumental loses parts of the music. The default is 5.</source>
      <translation>VR 分離人聲的強度，範圍為 -100 至 100。</translation>
    </message>
    <message>
      <source>How the models' versions of a stem are merged. Maximum sounds fuller but lets more of the other parts through. Minimum sounds cleaner but thinner. Median drops a mistake only one model makes, and Average blends them all evenly.</source>
      <translation>設定不同模型的同一分軌如何合併。最大值更飽滿，也可能保留更多串音。</translation>
    </message>
    <message>
      <source>How to Get It</source>
      <translation>獲取方式</translation>
    </message>
    <message>
      <source>How to Get It...</source>
      <translation>獲取方式...</translation>
    </message>
    <message>
      <source>How well a part has to fit before it is placed, from 0 to 1. Automatic is the default: 0.5, and lower only when your songs need it.</source>
      <translation>加入片段所需的最低匹配度，範圍為 0 至 1，預設自動。</translation>
    </message>
    <message>
      <source>How wide a slice of the song a VR model looks at in each step. 512 is the default and suits most songs. A smaller value takes longer, and some listeners prefer 320.</source>
      <translation>VR 每次分析的視窗寬度，預設 512。</translation>
    </message>
    <message>
      <source>How your files are merged: keep the loudest parts (Maximum), the quietest (Minimum), the middle (Median), blend them evenly (Average) or add them together (Combine Inputs).</source>
      <translation>選擇保留最響部分（最大值）、最輕部分（最小值）或取平均等。</translation>
    </message>
    <message>
      <source>Huge</source>
      <translation>超大</translation>
    </message>
    <message>
      <source>Hugging Face answered with an error ({status}). Try again in a few minutes.</source>
      <translation>Hugging Face 返回錯誤（{status}），請稍後重試。</translation>
    </message>
    <message>
      <source>Hugging Face is asking UVR to slow down. Try again in a few minutes.</source>
      <translation>Hugging Face 請求過於頻繁，請稍後重試。</translation>
    </message>
    <message>
      <source>Hugging Face model page link</source>
      <translation>Hugging Face 模型頁面連結</translation>
    </message>
    <message>
      <source>Hugging Face sent the download to an address this UVR doesn't know ({host}), so UVR didn't follow it. Update UVR, or download the files in your browser and use the Manual tab.</source>
      <translation>Hugging Face 將下載重定向到未知地址（{host}），已停止。</translation>
    </message>
    <message>
      <source>INPUT BANDWIDTH</source>
      <translation>輸入頻寬</translation>
    </message>
    <message>
      <source>INSTRUMENTS</source>
      <translation>樂器</translation>
    </message>
    <message>
      <source>INTRO ANALYSIS</source>
      <translation>前奏分析</translation>
    </message>
    <message>
      <source>If UVR closes unexpectedly, it tells you the next time it opens and offers to save a report. The report is one zip file with UVR's logs, the same one Save Logs for Support makes.
- Nothing is sent anywhere. The file is yours to send when you report the problem.
- UVR only asks after a real crash. A power cut or a restart of your computer does not count.
Please Note: The logs name the files and folders you processed.</source>
      <translation>UVR 意外退出後，下次啟動會提示儲存崩潰報告。</translation>
    </message>
    <message>
      <source>If the graphics card runs out of memory during a separation, UVR finishes the job on the processor (CPU) by itself, which is slower. To stay on the card, close other programs that use it or choose the Conservative Memory profile.</source>
      <translation>若分離時視訊記憶體耗盡，UVR 會改用 CPU 完成任務。</translation>
    </message>
    <message>
      <source>If this error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log.</source>
      <translation>若問題持續，請在 UVR 的 GitHub 頁面反饋，連結見資源頁。</translation>
    </message>
    <message>
      <source>If you wish to support and donate to this project, click the link above!</source>
      <translation>點選上方連結即可捐贈支援本專案！</translation>
    </message>
    <message>
      <source>If your computer has more than one graphics card, choose which one runs the models. If you are unsure, leave it on Default.</source>
      <translation>多顯示卡電腦可指定執行模型的顯示卡。</translation>
    </message>
    <message>
      <source>Ignore Clipping</source>
      <translation>忽略削波</translation>
    </message>
    <message>
      <source>Importing Model...</source>
      <translation>正在匯入模型…</translation>
    </message>
    <message>
      <source>In a tool that uses two files, each track has its own window with its file, its waveform and its processing range. When you process several pairs at once, each pair keeps its own ranges.</source>
      <translation>雙檔案工具中，每條音軌有獨立視窗，可檢視檔案與波形。</translation>
    </message>
    <message>
      <source>In point</source>
      <translation>入點</translation>
    </message>
    <message>
      <source>In the source files: Track B's content is in time with Track A's</source>
      <translation>原始檔中 B 軌與 A 軌同步</translation>
    </message>
    <message>
      <source>In the source files: Track B's content is {source_ms:.3f} ms {side} of Track A's</source>
      <translation>原始檔中 B 軌相對 A 軌偏差 {source_ms:.3f} 毫秒（{side}）</translation>
    </message>
    <message>
      <source>Inference Enhancements</source>
      <translation>推理增強</translation>
    </message>
    <message>
      <source>Inference Enhancements is the third control in a model's Advanced Controls on the main window. Clicking it opens a small panel with the options the chosen model supports. Each one runs the model more than once and averages the results, which evens out small mistakes.
- TTA: runs the model on slightly altered copies of the song.
- Shift Averaging, with BigShifts Passes or Shifts: runs the model on copies of the song moved in time.
- Left and Right Separately: runs the model on the left and the right channel one at a time, each as a mono song, and puts the two back together instead of averaging. See Process Left and Right Separately.
- Passes per file, at the top right of the panel: how many times the model will run on each file with what you have set.
Please Note:
- Every extra run adds to the time, so 3 passes per file take roughly three times as long as 1.
- The button names what is on, such as TTA, BigShifts x4. It reads None when everything is off.
- Press Esc or click outside the panel to close it.
- The same settings are on the model family's page of the Settings Guide.</source>
      <translation>「推理增強」是主視窗中模型「高階控制」裡的第三個控制元件。點選它會開啟一個小面板，列出所選模型支援的選項。每個選項都會讓模型執行不止一次，再對結果取平均，從而抵消細小的錯誤。
- TTA：在稍作改動的歌曲副本上執行模型。
- 移位平均（配合「BigShifts 遍數」或「移位次數」）：在時間上平移過的歌曲副本上執行模型。
- 左右聲道分開：把左聲道和右聲道各當作一首單聲道歌曲，依次執行模型，然後把兩者重新合在一起，而不是取平均。詳見「左右聲道分開處理」。
- 面板右上角的「每個檔案的遍數」：按你的設定，模型會對每個檔案執行多少次。
請注意：
- 每多執行一次都會增加耗時，所以每個檔案 3 遍大約要花 1 遍的三倍時間。
- 按鈕上會顯示已開啟的選項，例如「TTA, BigShifts x4」。全部關閉時顯示「無」。
- 按 Esc 鍵或點選面板外部，就能關閉它。
- 同樣的設定也在「設定指南」中這個模型系列的頁面上。</translation>
    </message>
    <message>
      <source>Inference Mode</source>
      <translation>推理模式</translation>
    </message>
    <message>
      <source>Inference Mode is a PyTorch feature that skips work the models don't need, which can make them faster.
- It applies to MDX23C, Roformer, SCNet and Bandit models.
- Some graphics cards, mostly older ones, produce silent output with it on. If that happens, turn it off. Nothing else changes.
- It's always off under DirectML.
Off by default. The switch is on the Roformer &amp; MDX23C page of the Settings Guide.</source>
      <translation>PyTorch 推理模式會跳過模型執行時不需要的操作，以提高速度。</translation>
    </message>
    <message>
      <source>Information unavailable.</source>
      <translation>暫無資訊。</translation>
    </message>
    <message>
      <source>Input</source>
      <translation>輸入</translation>
    </message>
    <message>
      <source>Input Bandwidth (UniverSR)</source>
      <translation>輸入頻寬（UniverSR）</translation>
    </message>
    <message>
      <source>Input Bandwidth set to {khz} kHz (Auto).
</source>
      <translation>輸入頻寬已自動設為 {khz} kHz。
</translation>
    </message>
    <message>
      <source>Input Code</source>
      <translation>輸入程式碼</translation>
    </message>
    <message>
      <source>Input Manager</source>
      <translation>輸入管理器</translation>
    </message>
    <message>
      <source>Input Manager and Ranges</source>
      <translation>輸入管理與範圍</translation>
    </message>
    <message>
      <source>Input Stem Name</source>
      <translation>輸入分軌名</translation>
    </message>
    <message>
      <source>Input Unique Stem Name</source>
      <translation>請輸入唯一的分軌名</translation>
    </message>
    <message>
      <source>Inputs</source>
      <translation>輸入</translation>
    </message>
    <message>
      <source>Install</source>
      <translation>安裝</translation>
    </message>
    <message>
      <source>Install Language...</source>
      <translation>安裝語言...</translation>
    </message>
    <message>
      <source>Install Model</source>
      <translation>安裝模型</translation>
    </message>
    <message>
      <source>Install Model is at the bottom of the model list and on the Installed Models page of the Settings Guide. It installs one model file at a time:
1. UVR reads the file to find out what type of model it is. If the file could be more than one type, it asks you.
2. Choose Copy, which leaves your original file where it is, or Move.
3. If the model needs a yaml config file, UVR takes it from the same folder as the model file, or asks you to choose it.
4. If UVR doesn't recognize the model, it asks you for its settings (see Unrecognized Models).
5. UVR loads the model once on the processor to check that it works. If it fails, it's removed again, your own file is left untouched and the reason is written to the Error Log.
Accepted files:
- VR: a .pth file.
- MDX-Net: an .onnx or .ckpt file.
- MDX23C, Roformer, SCNet and Bandit: a .ckpt, .pth or .safetensors file together with its yaml config.
- Demucs: a v3 or v4 .yaml with its .th files in the same folder, or a v1 or v2 .th or .gz file.
- Apollo and the other tool models: install these from the model list of their own tool in the Audio Tools.
Note: If the model is already installed, even under another name, UVR tells you and doesn't copy it again.</source>
      <translation>可從模型列表底部或「已安裝模型」頁開啟安裝工具。</translation>
    </message>
    <message>
      <source>Install Model opens on From Hugging Face, because it's the easiest way.
- From Hugging Face: paste the link of a model's Hugging Face page. If the model's developer put a uvr.json file on the page, UVR downloads the model, checks it and installs it. No downloads folder, no picking files.
- Manual: the way it has always worked. Choose a model file you already have and UVR installs it.
Note: If you choose or drop a file, UVR switches to Manual for you.</source>
      <translation>預設從 Hugging Face 安裝，也可以選擇手動安裝。</translation>
    </message>
    <message>
      <source>Install Model...</source>
      <translation>安裝模型…</translation>
    </message>
    <message>
      <source>Install New Yaml</source>
      <translation>安裝新 YAML</translation>
    </message>
    <message>
      <source>Install and Stop</source>
      <translation>安裝並停止</translation>
    </message>
    <message>
      <source>Install as "{0}"</source>
      <translation>安裝為「{0}」</translation>
    </message>
    <message>
      <source>Install downloads exactly the files the page's uvr.json lists, nothing else.
- Every file is checked against uvr.json. If one doesn't match, nothing is installed.
- UVR then reads the model itself, the same way as the Manual tab, and loads it once to make sure it works. If anything fails, nothing is changed.
- Stop, or closing the window, stops the download. What was downloaded is kept for the next try.
Note: If the model is already installed, even under another name, UVR tells you and doesn't copy it again.</source>
      <translation>只下載頁面中 uvr.json 列出的檔案。</translation>
    </message>
    <message>
      <source>Install in Progress</source>
      <translation>正在安裝</translation>
    </message>
    <message>
      <source>Installed</source>
      <translation>已安裝</translation>
    </message>
    <message>
      <source>Installed Model</source>
      <translation>已安裝的模型</translation>
    </message>
    <message>
      <source>Installed Models</source>
      <translation>已安裝模型</translation>
    </message>
    <message>
      <source>Installed {name}.</source>
      <translation>已安裝 {name}。</translation>
    </message>
    <message>
      <source>Installed.</source>
      <translation>安裝完成。</translation>
    </message>
    <message>
      <source>Installing and checking the model, please wait...</source>
      <translation>正在安裝並檢查模型，請稍候…</translation>
    </message>
    <message>
      <source>Installs a model file you downloaded yourself. UVR works out what kind of model it is, puts it in the right folder and loads it once to make sure it works.</source>
      <translation>安裝自行下載的模型檔案，UVR 會自動判斷模型型別。</translation>
    </message>
    <message>
      <source>Instrumental</source>
      <translation>伴奏</translation>
    </message>
    <message>
      <source>Instrumental Only</source>
      <translation>僅伴奏</translation>
    </message>
    <message>
      <source>Instrumental/Vocals</source>
      <translation>伴奏 / 人聲</translation>
    </message>
    <message>
      <source>Instruments (Audio to MIDI)</source>
      <translation>樂器（音訊轉 MIDI）</translation>
    </message>
    <message>
      <source>Insufficient Storage</source>
      <translation>儲存空間不足</translation>
    </message>
    <message>
      <source>Interface</source>
      <translation>介面</translation>
    </message>
    <message>
      <source>Interpolation</source>
      <translation>插值</translation>
    </message>
    <message>
      <source>Intro Analysis</source>
      <translation>前奏分析</translation>
    </message>
    <message>
      <source>Invalid Folder</source>
      <translation>資料夾無效</translation>
    </message>
    <message>
      <source>Invalid Input</source>
      <translation>輸入無效</translation>
    </message>
    <message>
      <source>Invalid Model</source>
      <translation>模型無效</translation>
    </message>
    <message>
      <source>Invalid Output Folder</source>
      <translation>輸出資料夾無效</translation>
    </message>
    <message>
      <source>Inverted</source>
      <translation>已反相</translation>
    </message>
    <message>
      <source>Is Inverse Stem</source>
      <translation>是反向分軌</translation>
    </message>
    <message>
      <source>It goes to the {0}, so you can bring it back from there.</source>
      <translation>它會移到{0}，你可以從那裡把它找回來。</translation>
    </message>
    <message>
      <source>It's hidden by your search.</source>
      <translation>它被你的搜尋隱藏了。</translation>
    </message>
    <message>
      <source>It's picked right now, so that choice will be cleared.</source>
      <translation>你現在選用的就是它，所以這個選擇會被清除。</translation>
    </message>
    <message>
      <source>Item {0}/{1}</source>
      <translation>第 {0}/{1} 項</translation>
    </message>
    <message>
      <source>Its file is also kept elsewhere on this drive, for example by UVR5, so that copy stays.</source>
      <translation>它的檔案在這個磁碟的其他地方也有一份（比如 UVR5 裡），所以那一份會保留。</translation>
    </message>
    <message>
      <source>Jumps to the previous or the next place where a part was added, and plays it.</source>
      <translation>跳到上一個或下一個新增聲部的位置並播放。</translation>
    </message>
    <message>
      <source>Just a moment...</source>
      <translation>請稍候…</translation>
    </message>
    <message>
      <source>Karaoke</source>
      <translation>卡拉 OK</translation>
    </message>
    <message>
      <source>Karaoke Model</source>
      <translation>卡拉 OK 模型</translation>
    </message>
    <message>
      <source>Karaoke model</source>
      <translation>卡拉 OK 模型</translation>
    </message>
    <message>
      <source>Karaoke model (removes lead vocals, keeps backing)</source>
      <translation>卡拉 OK 模型（去主唱，留和聲）</translation>
    </message>
    <message>
      <source>Keep Both</source>
      <translation>兩者都保留</translation>
    </message>
    <message>
      <source>Keep Both saves the new file as {0} and leaves the old one untouched. Replace overwrites the old file, but only once the new one is completely written.</source>
      <translation>選擇兩者都保留會將新檔案另存為 {0}，保留原檔案。選擇替換則覆蓋原檔案。</translation>
    </message>
    <message>
      <source>Keep Phrases Together</source>
      <translation>保持樂句連貫</translation>
    </message>
    <message>
      <source>Keep Stereo Width</source>
      <translation>保持立體聲寬度</translation>
    </message>
    <message>
      <source>Keep UVR windows centered on the main window</source>
      <translation>讓 UVR 子視窗相對主視窗居中</translation>
    </message>
    <message>
      <source>Keep Working</source>
      <translation>繼續工作</translation>
    </message>
    <message>
      <source>Keep the mix under the ceiling, the way the stems are limited (the General page's limiter is for the stems Separation writes, this one is for the mix you hear and export)</source>
      <translation>按一般頁的限幅設定將混音控制在電平上限以內。</translation>
    </message>
    <message>
      <source>Keeps each model's own result as well as the merged one, so you can compare the models or merge them differently later.</source>
      <translation>同時保留各模型的獨立結果和合並結果，以便比較。</translation>
    </message>
    <message>
      <source>Keeps every output file under the Ceiling by turning the volume down only at the moments that would go over, so nothing clips. Turn it on when your stems come out distorted.</source>
      <translation>僅在峰值過高時降低音量，防止輸出超過電平上限。</translation>
    </message>
    <message>
      <source>Keeps the Advanced Controls open under the main controls, so the most useful settings of the chosen model or tool are always in view.</source>
      <translation>在主控制元件下方持續顯示高階控制，方便調整常用設定。</translation>
    </message>
    <message>
      <source>Keeps the level of your file the same. On is the default. With it off, Rubber Band turns a loud file down if it would clip.</source>
      <translation>預設保持原電平。關閉後 Rubber Band 可調低音量。</translation>
    </message>
    <message>
      <source>Keeps the sound in the middle of a stereo mix, like a lead vocal, clear and in focus. Off is the default.</source>
      <translation>保持立體聲中央的聲音清晰，例如主唱。</translation>
    </message>
    <message>
      <source>Keeps the tone clear by holding nearby frequencies together. On is the default. Works with Faster only.</source>
      <translation>讓鄰近頻率保持相位關聯，維持清晰音色，預設開啟。</translation>
    </message>
    <message>
      <source>Keeps voices and instruments sounding natural when the pitch changes, so a shifted voice doesn't sound like a smaller or larger person.</source>
      <translation>變調時保持人聲和樂器音色自然。</translation>
    </message>
    <message>
      <source>Keeps voices sounding natural when the pitch moves, so a voice shifted up doesn't sound like a cartoon.</source>
      <translation>變調時保留共振峰，減少人聲音色失真。</translation>
    </message>
    <message>
      <source>Key</source>
      <translation>調性</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match</source>
      <translation>調性與速度匹配</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match Rendering</source>
      <translation>調性與速度匹配渲染</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match could not find the key of both tracks. Press Analyze Both in the Key &amp; Tempo Match tool and check the keys, or type them in yourself, then try again.</source>
      <translation>未能識別兩軌調性，請點選「分析兩軌」或手動選擇。</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match could not find the tempo of both tracks. Press Analyze Both in the Key &amp; Tempo Match tool and check the tempos, or type them in yourself, then try again.</source>
      <translation>未能識別兩軌速度，請點選「分析兩軌」或手動填寫。</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match needs the Rubber Band command line tool (rubberband). It is bundled with the Windows and macOS builds. On Linux install the rubberband-cli package, or put the rubberband binary next to the application or on the PATH.</source>
      <translation>匹配調性和速度需要隨軟體提供的 Rubber Band 命令列工具（rubberband）。</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match: choose Track A and Track B first.</source>
      <translation>請先選擇 A 軌和 B 軌。</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match: choose both tracks and press Analyze Both, or type the keys and tempos.</source>
      <translation>請選擇兩軌並點選「分析兩軌」，或輸入調性和速度。</translation>
    </message>
    <message>
      <source>Key &amp; Tempo Match: turn on Match Key, Match Tempo or both.</source>
      <translation>請啟用匹配調性、匹配速度或同時啟用兩者。</translation>
    </message>
    <message>
      <source>Key of a Song</source>
      <translation>歌曲調性</translation>
    </message>
    <message>
      <source>Key of {0}</source>
      <translation>{0} 的調性</translation>
    </message>
    <message>
      <source>Key: {0}</source>
      <translation>調性：{0}</translation>
    </message>
    <message>
      <source>Key: {key}</source>
      <translation>調性：{key}</translation>
    </message>
    <message>
      <source>Keyboard Shortcuts</source>
      <translation>鍵盤快捷鍵</translation>
    </message>
    <message>
      <source>Kim Vocal 1 and 2, Kim Inst and MelBand Roformer Kim.</source>
      <translation>Kim Vocal 1 和 2、Kim Inst 以及 MelBand Roformer Kim。</translation>
    </message>
    <message>
      <source>Kimberley Jensen</source>
      <translation>Kimberley Jensen</translation>
    </message>
    <message>
      <source>Kind of Track</source>
      <translation>音軌型別</translation>
    </message>
    <message>
      <source>Knowing what a track is helps AutoMashup decide what goes where.
- Vocals are placed in choruses first, and are kept at a steady level over the music instead of pushing the music down.
- Bass takes over the low end, and the main track's own low end is cleared under it.
- Drums keep their kick, and the main track dips a little so they cut through.
- Two full mixes or two drum tracks are only stacked when they fit very well.
Auto recognizes the stems UVR made by the stem name UVR wrote at the end of the file name, such as (Vocals), (Instrumental), (Drums) or (Bass). Any other file is treated as a whole song, whatever words are in its title.
A stem from somewhere else, such as an acapella you downloaded, is a whole song to Auto. Choose its kind in the box on its row so AutoMashup knows what it is. The box shows while Fine Tuning is open.</source>
      <translation>指定音軌型別可幫助自動混搭選擇合適的片段位置。</translation>
    </message>
    <message>
      <source>Known Limitations</source>
      <translation>已知限制</translation>
    </message>
    <message>
      <source>Kuielab &amp; Woosung Choi</source>
      <translation>Kuielab &amp; Woosung Choi</translation>
    </message>
    <message>
      <source>L/R</source>
      <translation>左/右</translation>
    </message>
    <message>
      <source>L/R Separately</source>
      <translation>左右分開</translation>
    </message>
    <message>
      <source>LOW CUTOFF (HZ)</source>
      <translation>低頻截止點（Hz）</translation>
    </message>
    <message>
      <source>Lambda001</source>
      <translation>Lambda001</translation>
    </message>
    <message>
      <source>Language</source>
      <translation>語言</translation>
    </message>
    <message>
      <source>Language files (*.ts);;All files (*)</source>
      <translation>語言檔案 (*.ts);;所有檔案 (*)</translation>
    </message>
    <message>
      <source>Language: {0}</source>
      <translation>語言：{0}</translation>
    </message>
    <message>
      <source>Large</source>
      <translation>大</translation>
    </message>
    <message>
      <source>Larger</source>
      <translation>較大</translation>
    </message>
    <message>
      <source>Later</source>
      <translation>稍後</translation>
    </message>
    <message>
      <source>Layering</source>
      <translation>疊加</translation>
    </message>
    <message>
      <source>Layers in Choruses</source>
      <translation>副歌層數</translation>
    </message>
    <message>
      <source>Lead Vocals</source>
      <translation>主唱</translation>
    </message>
    <message>
      <source>Lead Vocals Only</source>
      <translation>僅主唱</translation>
    </message>
    <message>
      <source>Left and Right Separately</source>
      <translation>左右聲道分開</translation>
    </message>
    <message>
      <source>Legacy (UVR5)</source>
      <translation>舊版（UVR5）</translation>
    </message>
    <message>
      <source>Legacy (UVR5) Mode</source>
      <translation>舊版（UVR5）模式</translation>
    </message>
    <message>
      <source>Legacy (UVR5) mode</source>
      <translation>舊版（UVR5）模式</translation>
    </message>
    <message>
      <source>Legacy (UVR5) runs the UVR5 alignment exactly as it was. It always writes the difference track.
In the Advanced Controls:
- Time Adjustment: how finely the timing is checked along the track. None turns it off. 1 uses the shortest window and 7 the longest. Shifts: Low, Medium and High try two, three or four window lengths in one run, which takes longer.
- Intro Analysis: how much of the start of the track is used to find the offset. Default uses the most, and 1 to 4 use less with each step. Shifts: Low, Medium and High try two, three or five lengths in one run.
- Volume Adjustment: how widely and how finely the volume is matched. None leaves the volume alone. Low, Medium, High and Very High search a wider range in finer steps, and take longer.
In the Legacy (UVR5) Mode section of the Align Inputs page in the Settings Guide, where Time Adjustment is called Time Window:
- Phase: whether Track B is flipped upside down (its polarity inverted) before it is compared.
- Phase Shifts: how many phase angles are tried. This helps with a track that came from vinyl or tape.
- Silence Matching: lines the tracks up by the silence at their start.
- Spectral Matching: also compares their frequency content.
Note for UVR5 users: Settings saved by UVR5 load into the new alignment, not into Legacy mode. To repeat a UVR5 result, choose Legacy (UVR5) yourself.</source>
      <translation>完全沿用 UVR5 的對齊方式，始終輸出差值軌。</translation>
    </message>
    <message>
      <source>Length Handling</source>
      <translation>長度處理</translation>
    </message>
    <message>
      <source>Lets Demucs work through the song in pieces instead of all at once, which keeps memory use down. Leave it on unless your machine has plenty of memory.</source>
      <translation>允許 Demucs 分段處理歌曲，以減少記憶體佔用。</translation>
    </message>
    <message>
      <source>Lets Matchering finish the result with its limiter, which makes it as loud as the reference without clipping (distortion from peaks that are too loud). On by default. Turn it off if you prefer to do the final limiting yourself.</source>
      <translation>使用 Matchering 限幅器讓輸出響度接近參考音軌。</translation>
    </message>
    <message>
      <source>Lets an AMD or Intel graphics card do the processing on Windows. It's experimental, so turn it off if a model gives silent or wrong output.</source>
      <translation>允許 Windows 使用 AMD 或 Intel 顯示卡處理，屬於實驗功能。</translation>
    </message>
    <message>
      <source>Lets you add any type of file to the input list, such as a video, and has FFmpeg try to read the audio from it.</source>
      <translation>允許新增影片等任意型別的檔案，並嘗試用 FFmpeg 讀取。</translation>
    </message>
    <message>
      <source>Lets you hear the song while you drag across its waveform in a player. Off by default: the sound waits and plays from where you let go.</source>
      <translation>在播放器波形上拖動時試聽當前位置的聲音，預設關閉。</translation>
    </message>
    <message>
      <source>Lets you process only part of a track. Set In and Set Out mark the start and end on the waveform, or you can type the times beside them. Full Track goes back to the whole song. Your original file is never changed.</source>
      <translation>讓你只處理音軌的一部分。「設定入點」和「設定出點」會在波形上標記開始和結束，你也可以在旁邊直接輸入時間。「完整音軌」會恢復為整首歌曲。你的原始檔案永遠不會被改動。</translation>
    </message>
    <message>
      <source>Lets you type UVR_CLI in any command window or script to separate songs without opening UVR, the same way you would run FFmpeg. Only command windows opened after the change will see it.</source>
      <translation>在命令列或指令碼中直接使用 UVR_CLI，無需開啟圖形介面。</translation>
    </message>
    <message>
      <source>Level</source>
      <translation>電平</translation>
    </message>
    <message>
      <source>Level Matching</source>
      <translation>電平匹配</translation>
    </message>
    <message>
      <source>Level from the player: {0} dB</source>
      <translation>播放器電平：{0} dB</translation>
    </message>
    <message>
      <source>Level: {gain_db:+.2f} dB ({level_mode})</source>
      <translation>電平：{gain_db:+.2f} dB（{level_mode}）</translation>
    </message>
    <message>
      <source>Level: {level_mode}</source>
      <translation>電平：{level_mode}</translation>
    </message>
    <message>
      <source>Level: {parts} ({level_mode})</source>
      <translation>電平：{parts}（{level_mode}）</translation>
    </message>
    <message>
      <source>Libraries</source>
      <translation>依賴庫</translation>
    </message>
    <message>
      <source>Libraries, Programs and Networks</source>
      <translation>依賴庫、程式與網路</translation>
    </message>
    <message>
      <source>License</source>
      <translation>許可證</translation>
    </message>
    <message>
      <source>License (for example MIT) [Unknown]: </source>
      <translation>許可證（例如 MIT）[未知]： </translation>
    </message>
    <message>
      <source>License: none declared by the publisher</source>
      <translation>許可證：釋出者未宣告</translation>
    </message>
    <message>
      <source>License: not specified</source>
      <translation>許可證：未指定</translation>
    </message>
    <message>
      <source>License: {0}</source>
      <translation>許可證：{0}</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>輕度</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>限幅器</translation>
    </message>
    <message>
      <source>Limiter Release</source>
      <translation>限幅器釋放時間</translation>
    </message>
    <message>
      <source>Limiter off, result normalized</source>
      <translation>限幅器已關閉，結果已歸一化</translation>
    </message>
    <message>
      <source>Limiter off, result not normalized</source>
      <translation>限幅器已關閉，結果未歸一化</translation>
    </message>
    <message>
      <source>Limits the transcription to one kind of instrument. Everything else in the file is left out.
- All Instruments: the default. The model decides what is playing.
- Piano, Guitar, Bass, Drums or Vocals: only that kind is written. Choose this when you already know what the file holds, such as a piano recording or a bass stem. It stops the model from guessing a wrong instrument.
Note: With Stem-aware on, each stem is already limited to what it can hold, and this choice narrows it further. Choosing Bass then transcribes the bass stem only.</source>
      <translation>僅對一種樂器轉譜，忽略其他聲音。</translation>
    </message>
    <message>
      <source>Lines Track B up with Track A and saves the difference between them. With a song as Track A and its instrumental as Track B, the difference is the vocal.</source>
      <translation>將 B 軌與 A 軌對齊，儲存兩者之差。可用原曲和伴奏提取人聲。</translation>
    </message>
    <message>
      <source>Lines the tracks up more finely than a single sample, the smallest unit of digital audio, which lets more of the shared sound cancel. On by default.</source>
      <translation>以小於一個取樣點的精度對齊音軌。</translation>
    </message>
    <message>
      <source>Lining up two versions of a song, such as a mix and its instrumental, so that one can be subtracted from the other.</source>
      <translation>對齊同一首歌的兩個版本（例如混音和伴奏），以便相減。</translation>
    </message>
    <message>
      <source>Linked</source>
      <translation>聯動</translation>
    </message>
    <message>
      <source>Linked gives every stem of a song the same volume change, so their balance stays the same. Per Stem brings each stem to the Target on its own.</source>
      <translation>對同一首歌的全部分軌應用相同增益，保持原有平衡。</translation>
    </message>
    <message>
      <source>Listed as "{tag}{stem}" (the version UVR loads it as).</source>
      <translation>列為「{tag}{stem}」（UVR 載入時使用的版本）。</translation>
    </message>
    <message>
      <source>Listening impressions and workflow suggestions from a community contributor. These are not measured rankings.</source>
      <translation>社群貢獻者提供的試聽感受和使用建議，僅供參考。</translation>
    </message>
    <message>
      <source>Listening to the stems a run made, mixing them, and exporting the mix.</source>
      <translation>試聽、混合並匯出處理後的分軌。</translation>
    </message>
    <message>
      <source>Lists every model UVR has, with its file, type, UID and settings file. This is also where you set or remove a model's alias, its custom display name.</source>
      <translation>列出所有模型及其檔案、型別、UID 和配置檔案。</translation>
    </message>
    <message>
      <source>Lists the download link of every model, so you can get a model with your web browser and install it by hand. Use it when the Download Center can't reach the server.</source>
      <translation>列出各模型下載連結，方便使用瀏覽器下載。</translation>
    </message>
    <message>
      <source>Load an ensemble you saved earlier, save the current one, or untick all the models.</source>
      <translation>載入已儲存的整合方案、儲存當前方案或取消所有勾選。</translation>
    </message>
    <message>
      <source>Load for Demucs</source>
      <translation>載入 Demucs 設定</translation>
    </message>
    <message>
      <source>Load for Full Application</source>
      <translation>載入全部應用設定</translation>
    </message>
    <message>
      <source>Load for MDX-Net</source>
      <translation>載入 MDX-Net 設定</translation>
    </message>
    <message>
      <source>Load for VR Arch</source>
      <translation>載入 VR 架構設定</translation>
    </message>
    <message>
      <source>Loaded settings "{0}".</source>
      <translation>已載入設定「{0}」。</translation>
    </message>
    <message>
      <source>Loading model</source>
      <translation>正在載入模型</translation>
    </message>
    <message>
      <source>Loading pre-process model ({pm}: {m})...</source>
      <translation>正在載入預處理模型（{pm}：{m}）…</translation>
    </message>
    <message>
      <source>Loading secondary model ({pm}: {m})...</source>
      <translation>正在載入輔助模型（{pm}：{m}）…</translation>
    </message>
    <message>
      <source>Loading the audio engine</source>
      <translation>正在載入音訊引擎</translation>
    </message>
    <message>
      <source>Loading the model list...</source>
      <translation>正在載入模型列表…</translation>
    </message>
    <message>
      <source>Loading version information...</source>
      <translation>正在載入版本資訊…</translation>
    </message>
    <message>
      <source>Loading vocal splitter model ({pm}: {m})...</source>
      <translation>正在載入人聲拆分模型（{pm}：{m}）…</translation>
    </message>
    <message>
      <source>Loading...</source>
      <translation>正在載入…</translation>
    </message>
    <message>
      <source>Local Range</source>
      <translation>區域性範圍</translation>
    </message>
    <message>
      <source>Local Timing Correction</source>
      <translation>區域性時間校正</translation>
    </message>
    <message>
      <source>Local Timing Correction measures the timing in blocks of this length. You can set from 20 to 1000 ms. The default is 100.
- Shorter: follows faster timing changes, but is easier to mislead on quiet or repetitive passages.
- Longer: steadier.
Note: The Precise mode uses 80 ms.</source>
      <translation>按此區塊長度測量區域性時間偏差。</translation>
    </message>
    <message>
      <source>Local timing: corrected up to {max_residual_ms:.2f} ms</source>
      <translation>區域性時間校正量最大為 {max_residual_ms:.2f} 毫秒</translation>
    </message>
    <message>
      <source>Local timing: its correction matched Track A worse than none, not applied</source>
      <translation>校正後與 A 軌匹配度下降，未應用區域性校正</translation>
    </message>
    <message>
      <source>Local timing: no confident blocks, skipped</source>
      <translation>沒有可靠區塊，已跳過區域性校正</translation>
    </message>
    <message>
      <source>Local timing: residual offsets negligible ({largest:.2f} samples), nothing to correct</source>
      <translation>剩餘偏差很小（{largest:.2f} 個取樣點），無需校正</translation>
    </message>
    <message>
      <source>Long</source>
      <translation>長</translation>
    </message>
    <message>
      <source>Long File Path</source>
      <translation>檔案路徑過長</translation>
    </message>
    <message>
      <source>Looking at what UVR5 has...</source>
      <translation>正在檢查 UVR5 的內容…</translation>
    </message>
    <message>
      <source>Looks online for a newer version of UVR and tells you what it finds.
- UVR also looks by itself each time it opens. When there is a newer version, a line in the console says so.
- When there is one, UVR offers to download and install it for you. A small window shows the download. Press Keep Working to hide it and go on with what you were doing.
- When the download is done, Restart to Update closes UVR, installs the update and opens UVR again. Later installs it when you close UVR instead, and until then this button reads Restart to Update. Your settings and models stay as they are.
- When UVR can't update itself, it offers to open the download page instead.
Please Note: This needs an internet connection.</source>
      <translation>線上查詢 UVR 的新版本，並告訴你結果。
- 每次開啟時，UVR 也會自動檢查。有新版本時，控制台中會有一行提示。
- 有新版本時，UVR 會提出幫你下載並安裝。一個小視窗會顯示下載進度。點選「繼續工作」可以隱藏它，繼續做你手頭的事。
- 下載完成後，「重啟以更新」會關閉 UVR、安裝更新並重新開啟 UVR。「稍後」則會在你關閉 UVR 時再安裝，在此之前，這個按鈕會顯示「重啟以更新」。你的設定和模型保持不變。
- 如果 UVR 無法自行更新，它會改為提出開啟下載頁面。
請注意：這需要連線網際網路。</translation>
    </message>
    <message>
      <source>Loop</source>
      <translation>迴圈</translation>
    </message>
    <message>
      <source>Loop cleared</source>
      <translation>已清除迴圈</translation>
    </message>
    <message>
      <source>Loop start: {0}</source>
      <translation>迴圈起點：{0}</translation>
    </message>
    <message>
      <source>Loop start: {0}. Click Set B where the part ends.</source>
      <translation>迴圈起點：{0}。請在終點點選「設定 B」。</translation>
    </message>
    <message>
      <source>Loop: {0} to {1}</source>
      <translation>迴圈範圍：{0} 至 {1}</translation>
    </message>
    <message>
      <source>Lossy formats such as MP3 make files smaller by throwing part of the sound away, mostly the high frequencies. That can leave a dull or watery sound. An Apollo model rebuilds what was lost.
1. Choose an Apollo model. You can get one from the Download Center, or add your own with Install Model.
2. Select your input files and press Start Processing.
What to know:
- The restored file is named after the input with _restored added, and it is always written at 44.1 kHz.
- Chunk Size, Overlap, TTA and Cutoff are in the Advanced Controls drawer under the main controls.
- GPU Conversion in Run Options works here the same way it does for a separation.</source>
      <translation>MP3 之類的有損格式會丟掉一部分聲音（主要是高頻）來減小檔案大小。這可能讓聲音發悶或者像隔著一層水。Apollo 模型可以重建丟失的部分。
1. 選擇一個 Apollo 模型。你可以從「下載中心」獲取，也可以用「安裝模型」新增你自己的模型。
2. 選擇輸入檔案，然後點選「開始處理」。
須知：
- 修復後的檔案以輸入檔名加上 _restored 命名，並且總是以 44.1 kHz 寫出。
- 「分塊大小」、「重疊」、TTA 和「截止頻率」位於主控制元件下方的「高階控制」面板中。
- 「執行選項」中的「GPU 加速」在這裡的作用和分離時一樣。</translation>
    </message>
    <message>
      <source>Loudness and Tone</source>
      <translation>響度與音色</translation>
    </message>
    <message>
      <source>Loudness only</source>
      <translation>僅響度</translation>
    </message>
    <message>
      <source>Low</source>
      <translation>低</translation>
    </message>
    <message>
      <source>Low Cut</source>
      <translation>低切</translation>
    </message>
    <message>
      <source>Low Cutoff (Hz)</source>
      <translation>低頻截止點（Hz）</translation>
    </message>
    <message>
      <source>Low Storage</source>
      <translation>儲存空間不足</translation>
    </message>
    <message>
      <source>Low storage warning.
{details}</source>
      <translation>儲存空間不足。{details}</translation>
    </message>
    <message>
      <source>M leaves this remix track out of the remix. S uses only the soloed remix tracks.</source>
      <translation>M 將此軌靜音，S 只使用已獨奏的混音軌。</translation>
    </message>
    <message>
      <source>MAIN STEM PAIR</source>
      <translation>主分軌組合</translation>
    </message>
    <message>
      <source>MDX</source>
      <translation>MDX</translation>
    </message>
    <message>
      <source>MDX segment size</source>
      <translation>MDX 分段大小</translation>
    </message>
    <message>
      <source>MDX-NET</source>
      <translation>MDX-NET</translation>
    </message>
    <message>
      <source>MDX-Net</source>
      <translation>MDX-Net</translation>
    </message>
    <message>
      <source>MDX-Net (ONNX / .ckpt)</source>
      <translation>MDX-Net（ONNX / .ckpt）</translation>
    </message>
    <message>
      <source>MDX-Net Model Settings</source>
      <translation>MDX-Net 模型設定</translation>
    </message>
    <message>
      <source>MDX23C and Roformer batch size</source>
      <translation>MDX23C 和 Roformer 批次大小</translation>
    </message>
    <message>
      <source>MDX23C, Roformer, SCNet and Bandit models cut the song into chunks, and the batch size is how many of those chunks go through the model together.
- Larger: can be a little faster on an NVIDIA card, and needs more of the card's memory.
- Default: one chunk at a time.
- You can choose from Default up to 64. The result sounds the same at every value.
Please Note: When the performance profile sets this value, the box is locked and its Help Hint shows the value. Choose the Custom profile to set it yourself. On Apple Silicon and DirectML, the Auto profile keeps your own value.
The box is on the Roformer &amp; MDX23C page of the Settings Guide.</source>
      <translation>MDX23C、Roformer、SCNet 和 Bandit 的批次大小決定同時處理的分塊數。</translation>
    </message>
    <message>
      <source>MDX23C, Roformer, SCNet and Bandit models work on the song in chunks that overlap, so you can't hear where one ends and the next begins. Here the overlap is a count: how many chunks cover each part of the song.
- 2: the default, and the fastest.
- 4: a common balance of quality and time.
- 8: slower. Each step up gains less than the one before.
You can choose from 2 to 100. The time grows with the number.</source>
      <translation>MDX23C、Roformer、SCNet 和 Bandit 使用重疊分塊以平滑銜接。</translation>
    </message>
    <message>
      <source>MDX23C, Roformer, SCNet, Bandit (yaml config)</source>
      <translation>MDX23C、Roformer、SCNet、Bandit（YAML 配置）</translation>
    </message>
    <message>
      <source>MEDLEYVOX</source>
      <translation>MEDLEYVOX</translation>
    </message>
    <message>
      <source>MIDI</source>
      <translation>MIDI</translation>
    </message>
    <message>
      <source>MODEL FAMILY</source>
      <translation>模型系列</translation>
    </message>
    <message>
      <source>MP3 Bitrate</source>
      <translation>MP3 位元率</translation>
    </message>
    <message>
      <source>MPS is incompatible with {m}. Defaulting to CPU.</source>
      <translation>MPS 與 {m} 不相容，改用 CPU。</translation>
    </message>
    <message>
      <source>MVSep</source>
      <translation>MVSep</translation>
    </message>
    <message>
      <source>Main</source>
      <translation>主要</translation>
    </message>
    <message>
      <source>Main Output</source>
      <translation>主輸出</translation>
    </message>
    <message>
      <source>Main Stem Pair</source>
      <translation>主分軌組合</translation>
    </message>
    <message>
      <source>Main Track</source>
      <translation>主軌</translation>
    </message>
    <message>
      <source>Main Track Dip</source>
      <translation>主軌衰減</translation>
    </message>
    <message>
      <source>Main Vocals Only</source>
      <translation>僅主模型人聲</translation>
    </message>
    <message>
      <source>Main drums</source>
      <translation>主軌鼓聲</translation>
    </message>
    <message>
      <source>Main drums by default. Two full songs played over each other means two drum kits at once, which can crowd a mashup. Main drums keeps one kit playing, and On and Off are there to play with.
- Main drums: AutoMashup listens bar by bar for where the main song has its own drums. There the remix drums stay out, and where the main song has none (a quiet intro, a vocal break) the remix drums come in, with a short fade at each change. The songs are split first, the same way as under Off, so the first remix with a new song takes longer.
- Off: each remix track that is a whole song is split once into vocals, drums, bass and other with the 4 stem model you have installed (htdemucs is the best choice). Its drums still set its beat and tempo, so it lands in the same places, but only its vocals, bass and other parts are added. The split is kept, so the same song is never split twice.
- With no 4 stem model installed, the drums are thinned with a simple filter instead, and some may still come through. The console says so.
- A remix track you marked as Vocals, Drums, Bass or Other is used as you chose it.
- On: everything of every remix track is mixed in, drums included, as AutoMashup always did.</source>
      <translation>預設保留主軌鼓聲，避免兩套鼓同時響起。</translation>
    </message>
    <message>
      <source>Main track</source>
      <translation>主軌</translation>
    </message>
    <message>
      <source>Main track: {main}. Adding {others}.</source>
      <translation>主軌為 {main}。正在新增 {others}。</translation>
    </message>
    <message>
      <source>Maintainer</source>
      <translation>維護者</translation>
    </message>
    <message>
      <source>Maintainer / Repository</source>
      <translation>維護者 / 倉庫</translation>
    </message>
    <message>
      <source>Makes MDX23C and Roformer models work on the song in pieces of the size they were built for, instead of the size in the Segment Size box. Keep it on unless you are lowering memory use by hand.</source>
      <translation>讓 MDX23C 和 Roformer 使用模型設計時的分塊大小。</translation>
    </message>
    <message>
      <source>Makes a different version of the remix with the same songs and settings.</source>
      <translation>使用相同歌曲和設定生成另一個混音版本。</translation>
    </message>
    <message>
      <source>Makes all the text and controls larger or smaller. The change applies right away.</source>
      <translation>調整所有文字和控制元件大小，立即生效。</translation>
    </message>
    <message>
      <source>Makes the Limiter also catch the peaks that appear between samples when a file is played back, which plain limiting misses. Turn it on for files you'll stream or deliver. It takes longer.</source>
      <translation>讓限幅器也檢測播放時相鄰取樣點之間出現的峰值。</translation>
    </message>
    <message>
      <source>Makes the input files faster or slower without changing their pitch. A Rate of 2.0 plays twice as fast, 0.5 at half speed. It needs the Rubber Band program.</source>
      <translation>保持音高不變，加快或放慢輸入檔案。速率 2.0 表示雙倍速。</translation>
    </message>
    <message>
      <source>Makes the remix of your songs so you can listen to it here. Nothing is saved until you click Save Remix.</source>
      <translation>生成混音供試聽，匯出前不會儲存。</translation>
    </message>
    <message>
      <source>Makes the waves in the banner move gently while the UVR window is in front. Turn it off for a still banner.</source>
      <translation>UVR 視窗位於前臺時，橫幅中的波形會緩慢移動。</translation>
    </message>
    <message>
      <source>Makes this song the main track, the one that is remixed. The other songs are the remix tracks.</source>
      <translation>將這首歌設為主軌，其餘歌曲作為混音軌。</translation>
    </message>
    <message>
      <source>Manage Inputs...</source>
      <translation>管理輸入…</translation>
    </message>
    <message>
      <source>Manage Models</source>
      <translation>管理模型</translation>
    </message>
    <message>
      <source>Manual</source>
      <translation>手動</translation>
    </message>
    <message>
      <source>Manual Downloads</source>
      <translation>手動下載</translation>
    </message>
    <message>
      <source>Manual Ensemble</source>
      <translation>手動整合</translation>
    </message>
    <message>
      <source>Manual Gain</source>
      <translation>手動增益</translation>
    </message>
    <message>
      <source>Manual Range</source>
      <translation>手動範圍</translation>
    </message>
    <message>
      <source>Manual downloads</source>
      <translation>手動下載</translation>
    </message>
    <message>
      <source>Many VR models stop short of the top of the hearing range, so their output has no highest frequencies and can sound dull.
- High-End Process copies the band just under the point where the model stops, and mirrors it into the missing range.
- The copy is never louder than the real highs of the song.
- The added highs are a copy, not something the model separated.
Off by default. It has no effect on VR6 models.</source>
      <translation>許多 VR 模型不覆蓋可聽頻率的最高部分，可用高頻補償填補。</translation>
    </message>
    <message>
      <source>Many of the models provided are also on X-Minus.
X-Minus benefits users without the computing resources to run the GUI or models locally.</source>
      <translation>許多模型也可在 X-Minus 上使用，便於沒有合適本地裝置的使用者。</translation>
    </message>
    <message>
      <source>Marks the end of the loop at the spot the song is at right now and turns Loop on. The song goes back to A and the part repeats.</source>
      <translation>將當前位置設為迴圈終點並開啟迴圈。</translation>
    </message>
    <message>
      <source>Marks the end of the loop at the spot the song is at right now and turns Loop on. The song goes back to A and the part repeats. You can also press B while the Practice bar is open.
- If A is not set yet, the loop starts at the beginning of the song.
- B needs a spot of its own. Clicked at the spot of A, nothing is set: play to where the part ends first.</source>
      <translation>在當前播放位置標記終點並開始迴圈。</translation>
    </message>
    <message>
      <source>Marks the start of the loop at the spot the song is at right now.</source>
      <translation>將當前播放位置設為迴圈起點。</translation>
    </message>
    <message>
      <source>Marks the start of the loop at the spot the song is at right now. You can also press A while the Practice bar is open. If B is already earlier, the two swap.</source>
      <translation>在當前播放位置標記迴圈起點。</translation>
    </message>
    <message>
      <source>Mashup Console</source>
      <translation>混搭控制台</translation>
    </message>
    <message>
      <source>Master</source>
      <translation>總控</translation>
    </message>
    <message>
      <source>Master volume</source>
      <translation>總音量</translation>
    </message>
    <message>
      <source>Masters your target track so it sounds like a reference track you like, with the same loudness, tone, peak level and stereo width.</source>
      <translation>對目標音軌進行母帶處理，使響度和音色接近參考軌。</translation>
    </message>
    <message>
      <source>Match Freq Cut-off</source>
      <translation>匹配截止頻率</translation>
    </message>
    <message>
      <source>Match Frequency Cut-off (MDX-Net)</source>
      <translation>匹配截止頻率（MDX-Net）</translation>
    </message>
    <message>
      <source>Match Key</source>
      <translation>匹配調性</translation>
    </message>
    <message>
      <source>Match Key needs a key for both tracks: analyze them or pick the keys.</source>
      <translation>兩條軌道都需要調性資訊，請先分析或手動選擇。</translation>
    </message>
    <message>
      <source>Match Key to Track B</source>
      <translation>匹配 B 軌調性</translation>
    </message>
    <message>
      <source>Match Tempo</source>
      <translation>匹配速度</translation>
    </message>
    <message>
      <source>Match Tempo needs a tempo for both tracks: analyze them or type the BPM.</source>
      <translation>兩條軌道都需要速度資訊，請先分析或輸入 BPM。</translation>
    </message>
    <message>
      <source>Match Tempo to Track B</source>
      <translation>匹配 B 軌速度</translation>
    </message>
    <message>
      <source>Matchering</source>
      <translation>Matchering</translation>
    </message>
    <message>
      <source>Matchering is missing from this installation. Please reinstall UVR. If you run UVR from its source code, install it with: pip install matchering</source>
      <translation>當前安裝缺少 Matchering，請重灌 UVR。若從原始碼執行，請補裝依賴。</translation>
    </message>
    <message>
      <source>Matchering makes one track sound like another. Use it to bring a rough mix closer to a finished track you like.
1. Target Audio: choose the file you want to change.
2. Reference Audio: choose the file whose sound you want.
3. Press Start Processing.
The target is matched to the reference in loudness, tonal balance, peak level and stereo width. The result is saved under the target's name with _(Matched) added.
- How loud the result gets: Matchering matches the loud parts of the song, not the average of the whole song, so a target with quiet verses stays quieter in those verses.
- A reference that's mastered very loud, an MP3 of a modern release for example, can give a result that's 2 to 3 dB quieter than the reference. Its peaks go past full scale, and Matchering turns the reference down to the Output Ceiling before it measures it. Set Output Ceiling to Standard to get close to 1 dB of that back.
- The result is always stereo at 44.1 kHz, in the WAV Type set on the General page of the Settings Guide.
- Each file can be up to 15 minutes long.
- The target and the reference must be different audio.
- What to Match and Output Ceiling are beside Choose Audio Tool. Tone Match Amount, Keep Stereo Width and Use Limiter are in the Advanced Controls drawer under the tool. Every Matchering setting, the limiter included, is under Matchering on the Align Inputs page of the Settings Guide.
Note: This tool needs the matchering Python package. The window tells you if it's missing.</source>
      <translation>讓目標音軌更接近參考音軌，可用來改善初步混音。</translation>
    </message>
    <message>
      <source>Matchering normally copies two things from the reference, how loud it is and how it sounds (its tonal balance, meaning how much bass, mids and treble it has).
- Loudness and Tone: the default, and what earlier versions always did.
- Loudness only: the target is made as loud as the reference, but its tone and stereo width stay exactly as they were. Use this when you like your mix and just want it louder.
- Tone only: the target takes on the reference's tonal balance and keeps its own loudness. Use this when the level is already where you want it.
Note: Tone Match Amount and Keep Stereo Width do nothing in Loudness only, so they're grayed out.</source>
      <translation>Matchering 預設匹配參考音軌的響度和音色。</translation>
    </message>
    <message>
      <source>Matchering smooths the reference's tonal balance before copying it, so it doesn't copy every tiny peak.
- Smooth: a broader, gentler match. Safer when the reference is a very different song.
- Standard: the default, and what earlier versions always did.
- Detailed: follows the reference more closely. It can sound more like it, but it can also copy things that belong only to that song.</source>
      <translation>匹配前會平滑參考音軌的頻率分佈，避免複製細小起伏。</translation>
    </message>
    <message>
      <source>Matchering works on files of up to 15 minutes. One of the two files is longer. Cut it to the part you want matched and try again.</source>
      <translation>Matchering 最長支援 15 分鐘。請先裁短超長檔案。</translation>
    </message>
    <message>
      <source>Matches the tone but keeps the target's own stereo width. Off by default.</source>
      <translation>匹配音色時保留目標原有的立體聲寬度，預設關閉。</translation>
    </message>
    <message>
      <source>Matches the tone of Track B to Track A before they are compared. Use it when the two versions were mastered differently, because they won't cancel out fully until their tone matches.</source>
      <translation>比較前先讓 B 軌音色匹配 A 軌，適合音色不同的版本。</translation>
    </message>
    <message>
      <source>Matching</source>
      <translation>匹配</translation>
    </message>
    <message>
      <source>Max Key Shift</source>
      <translation>最大移調量</translation>
    </message>
    <message>
      <source>Max Offset</source>
      <translation>最大偏移</translation>
    </message>
    <message>
      <source>Max Spec</source>
      <translation>最大頻譜</translation>
    </message>
    <message>
      <source>Max Spec/Average</source>
      <translation>最大頻譜 / 平均</translation>
    </message>
    <message>
      <source>Max Spec/Max Spec</source>
      <translation>最大頻譜 / 最大頻譜</translation>
    </message>
    <message>
      <source>Max Spec/Min Spec</source>
      <translation>最大頻譜 / 最小頻譜</translation>
    </message>
    <message>
      <source>Max Spectrum / Avg Waveform</source>
      <translation>最大頻譜 / 波形平均</translation>
    </message>
    <message>
      <source>Max Spectrum / Max Spectrum</source>
      <translation>最大頻譜 / 最大頻譜</translation>
    </message>
    <message>
      <source>Max Spectrum / Min Spectrum</source>
      <translation>最大頻譜 / 最小頻譜</translation>
    </message>
    <message>
      <source>Max Tempo Change</source>
      <translation>最大變速幅度</translation>
    </message>
    <message>
      <source>Max Waveform / Max Waveform</source>
      <translation>最大波形 / 最大波形</translation>
    </message>
    <message>
      <source>Maximum Spectrum</source>
      <translation>最大頻譜</translation>
    </message>
    <message>
      <source>Maximum Throughput</source>
      <translation>最高吞吐量</translation>
    </message>
    <message>
      <source>Maximum Waveform</source>
      <translation>最大波形</translation>
    </message>
    <message>
      <source>Median Spectrum</source>
      <translation>頻譜中位數</translation>
    </message>
    <message>
      <source>Median Spectrum / Median Spectrum</source>
      <translation>頻譜中位數 / 頻譜中位數</translation>
    </message>
    <message>
      <source>Median Waveform</source>
      <translation>波形中位數</translation>
    </message>
    <message>
      <source>Median Waveform / Median Waveform</source>
      <translation>波形中位數 / 波形中位數</translation>
    </message>
    <message>
      <source>Medium</source>
      <translation>中</translation>
    </message>
    <message>
      <source>MedleyVox</source>
      <translation>MedleyVox</translation>
    </message>
    <message>
      <source>MedleyVox pulls apart two voices that sing at the same time: duets, unisons and backing harmonies. It expects a vocal track with no music, so separate the vocals from the music first and give it that file.
- The track is mixed down to mono and processed at 24 kHz, so neither voice will have any sound above 12 kHz.
- Each voice is saved as a stereo file with the same sound in both channels.
- The model decides which singer becomes Voice 1, and that can change from song to song.
Choose a MedleyVox model first. In the Download Center, use the Model Family filter to find it. The Processing choice is in the Advanced Controls drawer under the main controls.</source>
      <translation>MedleyVox 分離同時演唱的兩路人聲，如對唱、齊唱和和聲。</translation>
    </message>
    <message>
      <source>MedleyVox vocal weights.</source>
      <translation>MedleyVox 人聲模型權重。</translation>
    </message>
    <message>
      <source>Mel-Band Roformer models.</source>
      <translation>Mel-Band Roformer 模型。</translation>
    </message>
    <message>
      <source>Merges the models' versions by comparing the raw audio samples instead of their frequency content. It's faster, but it can add distortion, so leave it off unless the normal merge is too slow.</source>
      <translation>通過比較原始音訊取樣值合併模型結果。</translation>
    </message>
    <message>
      <source>Merges two or more audio files you already have into one, using an ensemble algorithm. It works like the Ensemble workflow, but no model runs.</source>
      <translation>使用整合演算法將至少兩個已有音訊合併為一個。</translation>
    </message>
    <message>
      <source>Merges whole folders of stems, song by song, following a plan you build in one or more stages. It runs when you press Start Processing.</source>
      <translation>根據一個或多個階段的方案，逐首合併多個資料夾中的分軌。</translation>
    </message>
    <message>
      <source>Mid and side</source>
      <translation>中置與側向</translation>
    </message>
    <message>
      <source>Min Spec</source>
      <translation>最小頻譜</translation>
    </message>
    <message>
      <source>Min Spec/Average</source>
      <translation>最小頻譜 / 平均</translation>
    </message>
    <message>
      <source>Min Spec/Max Spec</source>
      <translation>最小頻譜 / 最大頻譜</translation>
    </message>
    <message>
      <source>Min Spec/Min Spec</source>
      <translation>最小頻譜 / 最小頻譜</translation>
    </message>
    <message>
      <source>Min Spectrum / Avg Waveform</source>
      <translation>最小頻譜 / 波形平均</translation>
    </message>
    <message>
      <source>Min Spectrum / Max Spectrum</source>
      <translation>最小頻譜 / 最大頻譜</translation>
    </message>
    <message>
      <source>Min Spectrum / Min Spectrum</source>
      <translation>最小頻譜 / 最小頻譜</translation>
    </message>
    <message>
      <source>Min Waveform / Min Waveform</source>
      <translation>最小波形 / 最小波形</translation>
    </message>
    <message>
      <source>Minimum Fit</source>
      <translation>最低匹配度</translation>
    </message>
    <message>
      <source>Minimum Spectrum</source>
      <translation>最小頻譜</translation>
    </message>
    <message>
      <source>Minimum Waveform</source>
      <translation>最小波形</translation>
    </message>
    <message>
      <source>Missing Component</source>
      <translation>缺少元件</translation>
    </message>
    <message>
      <source>Missing files</source>
      <translation>缺少檔案</translation>
    </message>
    <message>
      <source>Mix Exceeds Full Scale</source>
      <translation>混音超過滿刻度</translation>
    </message>
    <message>
      <source>Mix exported: {0}</source>
      <translation>混音已匯出至 {0}</translation>
    </message>
    <message>
      <source>Mixing and Export Mix</source>
      <translation>混音與匯出</translation>
    </message>
    <message>
      <source>Mode</source>
      <translation>模式</translation>
    </message>
    <message>
      <source>Model</source>
      <translation>模型</translation>
    </message>
    <message>
      <source>Model Aliases</source>
      <translation>模型別名</translation>
    </message>
    <message>
      <source>Model Authors</source>
      <translation>模型作者</translation>
    </message>
    <message>
      <source>Model Config</source>
      <translation>模型配置</translation>
    </message>
    <message>
      <source>Model Details</source>
      <translation>模型詳情</translation>
    </message>
    <message>
      <source>Model Family</source>
      <translation>模型系列</translation>
    </message>
    <message>
      <source>Model Installer</source>
      <translation>模型安裝器</translation>
    </message>
    <message>
      <source>Model Page Link</source>
      <translation>模型頁面連結</translation>
    </message>
    <message>
      <source>Model Parameters</source>
      <translation>模型引數</translation>
    </message>
    <message>
      <source>Model Parameters (VR)</source>
      <translation>模型引數（VR）</translation>
    </message>
    <message>
      <source>Model Parameters Changed</source>
      <translation>模型引數已更改</translation>
    </message>
    <message>
      <source>Model Problem</source>
      <translation>模型問題</translation>
    </message>
    <message>
      <source>Model Sample Mode Settings</source>
      <translation>模型試聽模式設定</translation>
    </message>
    <message>
      <source>Model Settings</source>
      <translation>模型設定</translation>
    </message>
    <message>
      <source>Model Test Mode</source>
      <translation>模型測試模式</translation>
    </message>
    <message>
      <source>Model Tools</source>
      <translation>模型工具</translation>
    </message>
    <message>
      <source>Model Type</source>
      <translation>模型型別</translation>
    </message>
    <message>
      <source>Model UID</source>
      <translation>模型 UID</translation>
    </message>
    <message>
      <source>Model UID: {uid}</source>
      <translation>模型 UID：{uid}</translation>
    </message>
    <message>
      <source>Model Weights</source>
      <translation>模型權重</translation>
    </message>
    <message>
      <source>Model Weights (Average Only)</source>
      <translation>模型權重（僅平均演算法）</translation>
    </message>
    <message>
      <source>Model Weights (Locked While Processing)</source>
      <translation>模型權重（處理期間鎖定）</translation>
    </message>
    <message>
      <source>Model details</source>
      <translation>模型詳情</translation>
    </message>
    <message>
      <source>Model files ({patterns});;All files (*)</source>
      <translation>模型檔案 ({patterns});;所有檔案 (*)</translation>
    </message>
    <message>
      <source>Model list loaded from the last refresh.</source>
      <translation>已載入上次重新整理的模型列表。</translation>
    </message>
    <message>
      <source>Model list refreshed.</source>
      <translation>已重新整理模型列表。</translation>
    </message>
    <message>
      <source>Model name [{default}]: </source>
      <translation>模型名稱 [{default}]： </translation>
    </message>
    <message>
      <source>Model on this page</source>
      <translation>此頁的模型</translation>
    </message>
    <message>
      <source>Model successfully installed.</source>
      <translation>模型安裝成功。</translation>
    </message>
    <message>
      <source>Model: {name}</source>
      <translation>模型：{name}</translation>
    </message>
    <message>
      <source>Models</source>
      <translation>模型</translation>
    </message>
    <message>
      <source>Models (nothing new)</source>
      <translation>模型（無新增）</translation>
    </message>
    <message>
      <source>Models ({0} new, {1})</source>
      <translation>模型（新增 {0} 個，{1}）</translation>
    </message>
    <message>
      <source>Models are not part of UVR. Each model you download belongs to its authors, and its license is shown in the Download Center.</source>
      <translation>模型歸各自作者所有，請查閱各自的許可證。</translation>
    </message>
    <message>
      <source>Models are published under different terms. Some are open source, some forbid commercial use, and many state no license at all.
- The License column of the Download Center shows the declared license as a tag, or a red N/A when none is on record.
- Rest the mouse on a red N/A, or open View Details, to see whether the publisher declared no license or nothing is on record at all.
- View License, in the right click menu of a row, opens the license text in your browser. UVR asks before it opens the page.
Please Note: UVR lists a model whatever its terms. Following those terms is between you and the author. A model without a declared license is not free of terms.</source>
      <translation>不同模型的授權條件不同。部分開源，部分禁止商用，請逐一檢視。</translation>
    </message>
    <message>
      <source>Models can't be deleted while UVR is processing. Please wait for the process to finish, or stop it, then try again.</source>
      <translation>UVR 正在處理時無法刪除模型。請等處理完成，或者停止處理，然後再試一次。</translation>
    </message>
    <message>
      <source>Models can't be deleted while a model is being installed. Please wait for the install to finish, then try again.</source>
      <translation>正在安裝模型時無法刪除模型。請等安裝完成，然後再試一次。</translation>
    </message>
    <message>
      <source>Models can't be deleted while a model is downloading. Please wait for the download to finish, or stop it, then try again.</source>
      <translation>正在下載模型時無法刪除模型。請等下載完成，或者停止下載，然後再試一次。</translation>
    </message>
    <message>
      <source>Models cannot be installed while UVR is processing. Please wait for the process to finish, or stop it, then try again.</source>
      <translation>處理期間無法安裝模型，請等待處理完成。</translation>
    </message>
    <message>
      <source>Models from Hugging Face are made by the community. UVR checks that the files are safe to load and that they work, but not who made them or how good they are.</source>
      <translation>Hugging Face 上的模型來自社群。請核實來源及許可後再安裝。</translation>
    </message>
    <message>
      <source>Models installed and model data refreshed.</source>
      <translation>模型已安裝，模型資料已重新整理。</translation>
    </message>
    <message>
      <source>Models installed.</source>
      <translation>模型已安裝。</translation>
    </message>
    <message>
      <source>Models installed. The model data tables could not be refreshed (offline?).</source>
      <translation>模型已安裝，但資料表重新整理失敗。請檢查網路連線。</translation>
    </message>
    <message>
      <source>Models on the same drive are shared with UVR5, so they take no extra space and stay in UVR6 even if UVR5 is uninstalled. Your theme, font, text size and language stay as they are in UVR6.</source>
      <translation>同一驅動器的模型與 UVR5 共享，不額外佔用空間。</translation>
    </message>
    <message>
      <source>Models to download</source>
      <translation>待下載模型</translation>
    </message>
    <message>
      <source>More Align Settings...</source>
      <translation>更多對齊設定…</translation>
    </message>
    <message>
      <source>More Ensemble Settings...</source>
      <translation>更多整合設定…</translation>
    </message>
    <message>
      <source>More Key &amp; Tempo Settings...</source>
      <translation>更多調性與速度設定…</translation>
    </message>
    <message>
      <source>More Languages</source>
      <translation>更多語言</translation>
    </message>
    <message>
      <source>More Matchering Settings...</source>
      <translation>更多 Matchering 設定…</translation>
    </message>
    <message>
      <source>More Model Settings...</source>
      <translation>更多模型設定…</translation>
    </message>
    <message>
      <source>More Options for This Section</source>
      <translation>本節更多選項</translation>
    </message>
    <message>
      <source>More Time Stretch &amp; Pitch Settings...</source>
      <translation>更多時間拉伸與變調設定...</translation>
    </message>
    <message>
      <source>More details are available in the Process Log.</source>
      <translation>詳情請檢視處理日誌。</translation>
    </message>
    <message>
      <source>More options for this section</source>
      <translation>本節更多選項</translation>
    </message>
    <message>
      <source>More options for this section: open all of its settings in the Settings Guide, or reset just this part to its defaults.</source>
      <translation>在設定指南中開啟本節全部選項，或只重置本節。</translation>
    </message>
    <message>
      <source>Most models are trained on stereo songs where the lead vocal sits in the middle. When a song is mixed differently, such as an older recording with the vocal on one side, the model can miss parts of it or take the wrong sound for the lead. This option does what you would otherwise do by hand: it splits the song into its left and right channels, separates each one on its own as a mono song, and puts the results back together into one stereo file.
- The model hears each channel with nothing beside it, so it judges every sound by how it sounds and not by where it sits in the stereo mix. Some models, such as de-effect models, can do a noticeably better job this way.
- It takes about twice as long, because the model runs once for each channel. Passes per file, in the Inference Enhancements panel, counts it.
- It works with MDX-Net, MDX23C, Roformer, SCNet, Bandit, Demucs and VR Architecture models, and in an Ensemble with each of those models. The Pre-process Model, secondary models, the vocal splitter and the De-mudder's extra runs are done the same way.
- A mono song runs once, as usual, since its two channels are the same. Mono models and models that turn mono into stereo also run as usual. A channel with no sound at all is not run and stays silent.
- With TTA on, the copy with the left and right channels swapped is skipped, since it would be the same as the song itself here.
Please Note: Each channel is separated without the model knowing about the other one, so a sound in the middle of the mix can come out slightly differently on each side. Listen to both ways on your song before choosing.
Off by default. In the Inference Enhancements panel it is called Left and Right Separately.</source>
      <translation>大多數模型是用主唱位於中間的立體聲歌曲訓練的。如果歌曲的混音方式不同，例如人聲偏在一側的老錄音，模型可能會漏掉一部分人聲，或者把別的聲音當成主唱。這個選項會替你完成原本要手動做的事：把歌曲拆成左聲道和右聲道，把每個聲道當作單聲道歌曲分別分離，再把結果合回一個立體聲檔案。
- 模型聽每個聲道時旁邊沒有別的聲道，所以它會根據聲音本身來判斷，而不是根據聲音在立體聲混音中的位置。有些模型（例如去效果模型）這樣處理效果會明顯更好。
- 耗時大約是兩倍，因為模型要為每個聲道各執行一次。「推理增強」面板中的「每個檔案的遍數」會把它計算在內。
- 它適用於 MDX-Net、MDX23C、Roformer、SCNet、Bandit、Demucs 和 VR Architecture 模型，也適用於包含這些模型的 Ensemble。預處理模型、輔助模型、人聲拆分器以及 De-mudder 的額外執行也會以同樣的方式處理。
- 單聲道歌曲照常只執行一次，因為它的兩個聲道是一樣的。單聲道模型和把單聲道轉為立體聲的模型也照常執行。完全沒有聲音的聲道不會執行，保持靜音。
- 開啟 TTA 時，會跳過左右聲道互換的那份副本，因為在這裡它和歌曲本身是一樣的。
請注意：每個聲道都是在模型不知道另一個聲道的情況下分離的，所以混音中間的聲音在左右兩側分離出來可能會略有不同。請先在你的歌曲上聽聽兩種方式，再做選擇。
預設關閉。在「推理增強」面板中，它叫作「左右聲道分開」。</translation>
    </message>
    <message>
      <source>Move</source>
      <translation>移動</translation>
    </message>
    <message>
      <source>Move down (Ctrl+Down)</source>
      <translation>下移（Ctrl+↓）</translation>
    </message>
    <message>
      <source>Move the file down</source>
      <translation>下移檔案</translation>
    </message>
    <message>
      <source>Move the file up</source>
      <translation>上移檔案</translation>
    </message>
    <message>
      <source>Move the selected file to the other list</source>
      <translation>將選中檔案移到另一列表</translation>
    </message>
    <message>
      <source>Move the selected source down</source>
      <translation>下移所選來源</translation>
    </message>
    <message>
      <source>Move the selected source up</source>
      <translation>上移所選來源</translation>
    </message>
    <message>
      <source>Move up (Ctrl+Up)</source>
      <translation>上移（Ctrl+↑）</translation>
    </message>
    <message>
      <source>Moves every stem except the drums up or down by the same number of semitones. The speed stays the same.
- Click the arrows, or press Up and Down while the Practice bar is open. 0 goes back to the original key right away.
- The new key is prepared in the background. The song keeps playing and switches at the same spot when it is ready. The number beside the box and the line under the player say how far it is.
- The last three keys you used for a song are kept until you close the player, so going back to one of them is instant. In a run of several songs, this holds for the song on screen and the one before it.
- The key beside the box is the key you are now playing in. It takes the number's place once the new key is playing.
- If the new key cannot be made, the line under the player says why, and Transpose goes back to the key that is playing.
Note: Vocals keep their natural tone. Up to 3 or 4 semitones either way usually sounds natural.</source>
      <translation>將鼓以外的分軌統一移調，速度不變。</translation>
    </message>
    <message>
      <source>Moves the pitch of the input files up or down by a number of semitones (half steps). The speed stays the same unless Quality is set to Resample.</source>
      <translation>按半音數升高或降低輸入檔案的音高。</translation>
    </message>
    <message>
      <source>Moves the song up or down in semitones, from -12 to +12, without changing its speed. The song keeps playing in the old key while UVR prepares the new one, and the number beside the box counts up.</source>
      <translation>在不改變速度的情況下移調，範圍為 -12 至 +12 個半音。</translation>
    </message>
    <message>
      <source>Multi-Network Only Options</source>
      <translation>多網路專用選項</translation>
    </message>
    <message>
      <source>Multi-Stem</source>
      <translation>多分軌</translation>
    </message>
    <message>
      <source>Multi-stem Ensemble</source>
      <translation>多分軌整合</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>靜音</translation>
    </message>
    <message>
      <source>Mute and Solo</source>
      <translation>靜音與獨奏</translation>
    </message>
    <message>
      <source>Mute {0}</source>
      <translation>將 {0} 靜音</translation>
    </message>
    <message>
      <source>Muted in the player</source>
      <translation>播放器中已靜音</translation>
    </message>
    <message>
      <source>N/A</source>
      <translation>不適用</translation>
    </message>
    <message>
      <source>N_FFT Scale</source>
      <translation>N_FFT 尺度</translation>
    </message>
    <message>
      <source>Name</source>
      <translation>名稱</translation>
    </message>
    <message>
      <source>Name Settings</source>
      <translation>命名設定</translation>
    </message>
    <message>
      <source>Name, network, author, license</source>
      <translation>名稱、網路、作者、許可證</translation>
    </message>
    <message>
      <source>Name:</source>
      <translation>名稱：</translation>
    </message>
    <message>
      <source>Narrows the model list down by architecture, by what a model is best for, or to your favorites. The first choice in each part of the menu shows everything again.</source>
      <translation>按架構、適用場景或收藏狀態篩選模型。</translation>
    </message>
    <message>
      <source>Native Phase</source>
      <translation>原始相位</translation>
    </message>
    <message>
      <source>Needs two or more models.</source>
      <translation>至少需要兩個模型。</translation>
    </message>
    <message>
      <source>Negative Phase</source>
      <translation>負相位</translation>
    </message>
    <message>
      <source>Network</source>
      <translation>網路</translation>
    </message>
    <message>
      <source>Networks and Research</source>
      <translation>網路與研究</translation>
    </message>
    <message>
      <source>Networks and Research Code</source>
      <translation>網路與研究程式碼</translation>
    </message>
    <message>
      <source>Never</source>
      <translation>從不</translation>
    </message>
    <message>
      <source>New update found: {version}. It is downloading in the background and installs when you close UVR.</source>
      <translation>發現新版本：{version}。它正在後臺下載，會在你關閉 UVR 時安裝。</translation>
    </message>
    <message>
      <source>Next part</source>
      <translation>下一片段</translation>
    </message>
    <message>
      <source>Next track</source>
      <translation>下一軌</translation>
    </message>
    <message>
      <source>Next version</source>
      <translation>下一版本</translation>
    </message>
    <message>
      <source>No GPU found</source>
      <translation>未找到 GPU</translation>
    </message>
    <message>
      <source>No</source>
      <translation>否</translation>
    </message>
    <message>
      <source>No 4 stem model is installed, so AutoMashup listened for the main track's drums with a simple filter instead. Install a 4 stem model such as htdemucs from the Download Center for a cleaner result.</source>
      <translation>未安裝四分軌模型，改用簡單濾波器檢測主軌鼓聲。</translation>
    </message>
    <message>
      <source>No 4 stem model is installed, so AutoMashup thinned the remix tracks' drums with a simple filter instead. Some drums may still come through. Install a 4 stem model such as htdemucs from the Download Center for a clean result.</source>
      <translation>未安裝四分軌模型，改用簡單濾波器削弱混音軌鼓聲。</translation>
    </message>
    <message>
      <source>No Bass</source>
      <translation>無貝斯</translation>
    </message>
    <message>
      <source>No Brass</source>
      <translation>無銅管</translation>
    </message>
    <message>
      <source>No Defined Parameters Found</source>
      <translation>未找到自訂引數</translation>
    </message>
    <message>
      <source>No Drums</source>
      <translation>無鼓</translation>
    </message>
    <message>
      <source>No Files</source>
      <translation>無檔案</translation>
    </message>
    <message>
      <source>No Guitar</source>
      <translation>無吉他</translation>
    </message>
    <message>
      <source>No Internet Connection</source>
      <translation>無網路連線</translation>
    </message>
    <message>
      <source>No Model Chosen</source>
      <translation>尚未選擇模型</translation>
    </message>
    <message>
      <source>No Model Selected</source>
      <translation>未選中模型</translation>
    </message>
    <message>
      <source>No Other</source>
      <translation>去除其他聲部</translation>
    </message>
    <message>
      <source>No Piano</source>
      <translation>無鋼琴</translation>
    </message>
    <message>
      <source>No Strings</source>
      <translation>無絃樂</translation>
    </message>
    <message>
      <source>No Synthesizer</source>
      <translation>無合成器</translation>
    </message>
    <message>
      <source>No Wind Inst</source>
      <translation>無管樂</translation>
    </message>
    <message>
      <source>No Woodwinds</source>
      <translation>無木管</translation>
    </message>
    <message>
      <source>No audio output device</source>
      <translation>無音訊輸出裝置</translation>
    </message>
    <message>
      <source>No clipping</source>
      <translation>無削波</translation>
    </message>
    <message>
      <source>No description yet.</source>
      <translation>暫無說明。</translation>
    </message>
    <message>
      <source>No errors so far.</source>
      <translation>暫無錯誤。</translation>
    </message>
    <message>
      <source>No inputs selected. Add files or a folder, or drop them here.</source>
      <translation>未選擇輸入。請新增檔案或資料夾，也可直接拖入。</translation>
    </message>
    <message>
      <source>No license information is recorded.</source>
      <translation>沒有許可證資訊。</translation>
    </message>
    <message>
      <source>No license is recorded for this model.</source>
      <translation>此模型未記錄許可證。</translation>
    </message>
    <message>
      <source>No models are installed yet.</source>
      <translation>尚未安裝模型。</translation>
    </message>
    <message>
      <source>No models match the filter.</source>
      <translation>沒有匹配的模型。</translation>
    </message>
    <message>
      <source>No models selected.</source>
      <translation>未選擇模型。</translation>
    </message>
    <message>
      <source>No new stems selected. AutoMashup already has your songs: open it as it is, or select more stems to add.</source>
      <translation>未選擇新分軌。可直接開啟自動混搭或選擇更多分軌。</translation>
    </message>
    <message>
      <source>No notes were found in this file. The MIDI file is empty.</source>
      <translation>未檢測到音符，MIDI 檔案為空。</translation>
    </message>
    <message>
      <source>No output files to play</source>
      <translation>沒有可播放的輸出檔案</translation>
    </message>
    <message>
      <source>No runs yet.</source>
      <translation>暫無執行記錄。</translation>
    </message>
    <message>
      <source>No song has a file in every source the plan uses.</source>
      <translation>沒有歌曲在方案所用的全部來源中都有對應檔案。</translation>
    </message>
    <message>
      <source>No song name has "{0}" in it.</source>
      <translation>沒有包含「{0}」的歌名。</translation>
    </message>
    <message>
      <source>No songs yet. Open AutoMashup to add them.</source>
      <translation>尚無歌曲，請開啟自動混搭新增。</translation>
    </message>
    <message>
      <source>No stems selected yet. Select the stems you want to remix.</source>
      <translation>尚未選擇分軌，請選擇要混音的分軌。</translation>
    </message>
    <message>
      <source>No supported graphics card was found, so UVR will use the CPU.</source>
      <translation>沒有找到受支援的顯示卡，所以 UVR 會使用 CPU。</translation>
    </message>
    <message>
      <source>No valid input files were selected.</source>
      <translation>未選擇有效輸入檔案。</translation>
    </message>
    <message>
      <source>None</source>
      <translation>無</translation>
    </message>
    <message>
      <source>None found (CPU only)</source>
      <translation>未檢測到（僅 CPU）</translation>
    </message>
    <message>
      <source>None of UVR's parameter sets fit it. This model needs a parameter file from its author.</source>
      <translation>沒有匹配的內建引數，請向模型作者獲取引數檔案。</translation>
    </message>
    <message>
      <source>None of the chosen files can be processed by UVR, so the input list was not changed.</source>
      <translation>所選檔案均無法處理，輸入列表未更改。</translation>
    </message>
    <message>
      <source>Normal</source>
      <translation>正常</translation>
    </message>
    <message>
      <source>Normalize Output</source>
      <translation>輸出歸一化</translation>
    </message>
    <message>
      <source>Normalize Output moves the loudest peak (the single loudest moment) of every finished file to the Target level. Quiet results are raised and loud ones are lowered.
- It works on the peak level only. It does not measure how loud the file sounds overall (LUFS).
- Mode decides whether all the stems of a song share one volume change (Linked) or each gets its own (Per Stem).
- It's the last step of a run, after the models and any ensemble merge.
- A file is never raised by more than 60 dB, and silence stays silent.
- Align Inputs, Matchering and Phase Swapper ignore it, because the level of their outputs is the result itself.
Off by default.
Note for UVR5 users: The old Normalize Output only lowered files that went over full scale. A UVR5 setting with it on loads as a Target of 0.0 dBFS in Linked mode.</source>
      <translation>調整輸出檔案的峰值，使最響處達到指定電平。</translation>
    </message>
    <message>
      <source>Normalize Result</source>
      <translation>結果歸一化</translation>
    </message>
    <message>
      <source>Normalize Result is off in Tone only with the limiter off, so the loudness stays the target's</source>
      <translation>僅匹配音色且未啟用限幅器時，關閉歸一化以保持目標響度。</translation>
    </message>
    <message>
      <source>Normally Matchering also copies how wide the reference sounds, by matching the sides of the mix to the reference's sides.
- Off: the default. The stereo width moves toward the reference's.
- On: the left and right channels get the same tone change, so the target stays exactly as wide as it was. Use this when the reference is much wider or narrower than your mix.
It does nothing in Loudness only, where the width is kept anyway.</source>
      <translation>通常還會匹配參考軌的側向訊號，複製立體聲寬度。</translation>
    </message>
    <message>
      <source>Normally the console shows the file, the model, loading, processing, any warning and how long the run took. Verbose Mode adds:
- The batch sizes (how much audio is processed at once) that the performance profile chose, and for which device.
- The order an ensemble ran its models in.
- A short timing summary of the run and its slowest steps.
- The detailed lines about the output levels and the limiter (the step that keeps the loudest peaks under a set ceiling).
Note: The full detail of every run is always kept on the Process Log page of the Settings Guide, so you only need this if you want to follow it as it happens.</source>
      <translation>控制台通常顯示檔案、模型、載入、處理、警告和耗時。</translation>
    </message>
    <message>
      <source>Normally the input list only takes audio files and the formats FFmpeg (a free program that reads many audio and video formats) is known to read.
- On: any file can be added, and FFmpeg is asked to read it. FFmpeg must be installed.
- A file that can't be read fails the run. When you process several files at once, it's skipped with a note in the console and the run goes on.</source>
      <translation>預設只接受音訊檔案及 FFmpeg 支援的格式。</translation>
    </message>
    <message>
      <source>Normally the themes draw a quiet outline around each control, close to the color of the page. This option draws that outline in a stronger color, so every box, button and field has a clearly visible edge. It helps with low vision.
- The focus frame and every other color stay the same.
- Nothing moves or changes size.
- It works in every theme.</source>
      <translation>一般主題的控制元件輪廓較淡。開啟高對比度後邊緣更清楚。</translation>
    </message>
    <message>
      <source>Not Enough GPU Memory</source>
      <translation>視訊記憶體不足</translation>
    </message>
    <message>
      <source>Not Enough Memory</source>
      <translation>記憶體不足</translation>
    </message>
    <message>
      <source>Not Enough Models</source>
      <translation>模型數量不足</translation>
    </message>
    <message>
      <source>Not Now</source>
      <translation>暫不</translation>
    </message>
    <message>
      <source>Not available</source>
      <translation>不可用</translation>
    </message>
    <message>
      <source>Not available offline.</source>
      <translation>離線時不可用。</translation>
    </message>
    <message>
      <source>Not enough GPU memory to continue with the chosen settings.</source>
      <translation>視訊記憶體不足，無法按當前設定繼續。</translation>
    </message>
    <message>
      <source>Not enough GPU memory. Retrying with lower settings.</source>
      <translation>視訊記憶體不足，正在降低設定重試。</translation>
    </message>
    <message>
      <source>Not enough disk space to save {name} in {parent}</source>
      <translation>空間不足，無法將 {name} 儲存至 {parent}</translation>
    </message>
    <message>
      <source>Not enough files to process.
</source>
      <translation>待處理的檔案不足。
</translation>
    </message>
    <message>
      <source>Not enough files to process. Manual Ensemble needs at least two files.</source>
      <translation>檔案不足，手動整合至少需要兩個檔案。</translation>
    </message>
    <message>
      <source>Not enough files to process. {tool} needs two input files.</source>
      <translation>檔案不足，{tool} 需要兩個輸入檔案。</translation>
    </message>
    <message>
      <source>Not enough free storage to continue.
{details}</source>
      <translation>可用空間不足，無法繼續。{details}</translation>
    </message>
    <message>
      <source>Not found</source>
      <translation>未找到</translation>
    </message>
    <message>
      <source>Not installed</source>
      <translation>未安裝</translation>
    </message>
    <message>
      <source>Not installed. {0}</source>
      <translation>未安裝。{0}</translation>
    </message>
    <message>
      <source>Not saved yet.</source>
      <translation>尚未儲存。</translation>
    </message>
    <message>
      <source>Not specified</source>
      <translation>未指定</translation>
    </message>
    <message>
      <source>Note: The reference is {gap:.1f} seconds shorter than the target. The end of the target has no phase to borrow and can sound distorted there. A reference at least as long as the target avoids this.
</source>
      <translation>注意：參考音訊比目標短 {gap:.1f} 秒，目標末尾缺少參考相位，可能失真。建議使用不短於目標的參考音訊。
</translation>
    </message>
    <message>
      <source>Note: {note}</source>
      <translation>注意：{note}</translation>
    </message>
    <message>
      <source>Note: {note}
</source>
      <translation>注意：{note}
</translation>
    </message>
    <message>
      <source>Notes:</source>
      <translation>備註：</translation>
    </message>
    <message>
      <source>Nothing else changes. Your input files, your output folder and your saved settings stay as they are.</source>
      <translation>其他內容不變。輸入檔案、輸出資料夾和已儲存的設定都會保留。</translation>
    </message>
    <message>
      <source>Nothing has finished yet, so there are no results to play.</source>
      <translation>尚無已完成的任務，沒有可播放的結果。</translation>
    </message>
    <message>
      <source>Nothing in the guide matches "{0}"</source>
      <translation>指南中沒有匹配「{0}」的內容</translation>
    </message>
    <message>
      <source>Nothing needed to be brought over.</source>
      <translation>無需遷移。</translation>
    </message>
    <message>
      <source>Nothing to change: Track A already matches Track B.</source>
      <translation>A 軌已與 B 軌匹配，無需更改。</translation>
    </message>
    <message>
      <source>Nothing to write: turn on Save Aligned Track or Create Difference Track.
</source>
      <translation>沒有可寫入的內容，請啟用「儲存對齊軌」或「建立差值軌」。
</translation>
    </message>
    <message>
      <source>Nothing was added.</source>
      <translation>未新增任何內容。</translation>
    </message>
    <message>
      <source>Nothing was added. A folder can't be dropped here. Open it and drop its songs, or click Add Songs.</source>
      <translation>此處不接受資料夾，請開啟資料夾後拖入歌曲或點選新增。</translation>
    </message>
    <message>
      <source>Nothing was added. These aren't audio or video files.</source>
      <translation>未新增。這些不是音訊或影片檔案。</translation>
    </message>
    <message>
      <source>Nothing was added. These songs are already in the list.</source>
      <translation>歌曲已在列表中，未重複新增。</translation>
    </message>
    <message>
      <source>Nothing was added. These stems are already in the list.</source>
      <translation>分軌已在列表中，未重複新增。</translation>
    </message>
    <message>
      <source>Nothing was changed. The details are in the Error Log.</source>
      <translation>未作更改，詳情見錯誤日誌。</translation>
    </message>
    <message>
      <source>Nothing was copied.</source>
      <translation>未複製任何內容。</translation>
    </message>
    <message>
      <source>Notification Chimes</source>
      <translation>通知提示音</translation>
    </message>
    <message>
      <source>Now: the main track alone</source>
      <translation>當前僅播放主軌</translation>
    </message>
    <message>
      <source>Now: {names}</source>
      <translation>當前：{names}</translation>
    </message>
    <message>
      <source>ODE METHOD</source>
      <translation>ODE 方法</translation>
    </message>
    <message>
      <source>ODE Method (UniverSR)</source>
      <translation>ODE 方法（UniverSR）</translation>
    </message>
    <message>
      <source>ODE STEPS</source>
      <translation>ODE 步數</translation>
    </message>
    <message>
      <source>ODE Steps (UniverSR)</source>
      <translation>ODE 步數（UniverSR）</translation>
    </message>
    <message>
      <source>OUTPUT STEMS</source>
      <translation>輸出分軌</translation>
    </message>
    <message>
      <source>OVERLAP</source>
      <translation>重疊</translation>
    </message>
    <message>
      <source>Obtain codes by visiting one of the following links below.
From there you can donate, pledge, or just obtain the code!
 (Donations are not required to obtain VIP code)</source>
      <translation>訪問下方連結，檢視捐贈、贊助及獲取程式碼的方式。</translation>
    </message>
    <message>
      <source>Off</source>
      <translation>關閉</translation>
    </message>
    <message>
      <source>Off by default, so the verses stay as they are and the remix builds up in the choruses.
Turn it on for a fuller remix, or when the main track has few clear choruses.
Note: A vocal remix track always runs through the verses, in order, so its lyrics never jump around.</source>
      <translation>預設關閉，保留原主歌，主要在副歌加入混音。</translation>
    </message>
    <message>
      <source>Offer to save a report after a crash</source>
      <translation>崩潰後提示儲存報告</translation>
    </message>
    <message>
      <source>Official UVR BMAC</source>
      <translation>UVR 官方 BMAC</translation>
    </message>
    <message>
      <source>Offline: showing the model list bundled with UVR.</source>
      <translation>當前離線，顯示 UVR 自帶模型列表。</translation>
    </message>
    <message>
      <source>Offset Search</source>
      <translation>偏移搜尋</translation>
    </message>
    <message>
      <source>Offset candidates disagree ({method_a} {advance_a} vs {method_b} {advance_b} samples), keeping the one that matches better</source>
      <translation>偏移估算不一致（{method_a} 為 {advance_a}，{method_b} 為 {advance_b} 個取樣點），保留匹配較好者</translation>
    </message>
    <message>
      <source>Offset method: {method}</source>
      <translation>偏移方法：{method}</translation>
    </message>
    <message>
      <source>Offset method: {method}, fraction {fraction:+.3f}</source>
      <translation>偏移方法：{method}，小數部分 {fraction:+.3f}</translation>
    </message>
    <message>
      <source>Offset: {offset}</source>
      <translation>偏移：{offset}</translation>
    </message>
    <message>
      <source>Ok</source>
      <translation>確定</translation>
    </message>
    <message>
      <source>On</source>
      <translation>開啟</translation>
    </message>
    <message>
      <source>On: UVR measures the tempo of the song and writes it into the MIDI file, so the bars in your DAW line up closer to the music. Off: the file says 120 BPM.</source>
      <translation>開啟後將檢測到的速度寫入 MIDI 檔案，方便對齊小節。</translation>
    </message>
    <message>
      <source>On: UVR separates the song into stems first and transcribes each one by itself. The MIDI file is cleaner, and its tracks are named after the stems. It takes longer.</source>
      <translation>開啟後先分軌，再逐軌轉譜。</translation>
    </message>
    <message>
      <source>On: every remix track is moved to the key that sounds best with the main track, by at most 2 semitones by default.</source>
      <translation>開啟後各混音軌會在允許範圍內移調，以匹配主軌。</translation>
    </message>
    <message>
      <source>On: the remix tracks' drums are mixed in. Main drums: they play only where the main song has no drums of its own. Off: they only keep their beat in time and stay out of the remix.</source>
      <translation>開啟後混入其他音軌的鼓。選擇主軌鼓聲時優先保留主軌的鼓。</translation>
    </message>
    <message>
      <source>On: the verses of the main track can get new parts too, not just its choruses and drops.</source>
      <translation>開啟後，主歌也可加入新聲部。</translation>
    </message>
    <message>
      <source>Once a day, when UVR opens, it adds one to an anonymous count of how many copies of UVR were opened that day. All that comes out of it is one number for each day.
- It works like UVR's check for updates. UVR fetches a tiny file from UVR's page on GitHub, and GitHub counts how many times that file was fetched. UVR already fetches a small file from there each time it opens, to look for updates.
- Nothing about you is sent. No name, no ID for your copy, no settings, and nothing about your computer or your files.
- The count can't tell one copy from another, and it can't follow a copy from one day to the next.
- Your copy counts once a day at most, and not at all while you're offline. The only thing UVR keeps is the date it last counted, on your own computer.
- Untick it and UVR stops counting.
Please Note: The daily numbers are public on UVR's GitHub page, so anyone can look at them.</source>
      <translation>每天 UVR 第一次開啟時，會給一個匿名計數加一，這個計數記錄當天有多少份 UVR 被開啟過。最終得到的只是每天一個數字。
- 它的原理和 UVR 檢查更新一樣。UVR 從它在 GitHub 上的頁面獲取一個很小的檔案，GitHub 會統計這個檔案被獲取了多少次。UVR 每次開啟時本來就會從那裡獲取一個小檔案來檢查更新。
- 不會發送任何關於你的資訊。沒有名字，沒有你這份 UVR 的 ID，沒有設定，也沒有任何關於你的電腦或檔案的資訊。
- 這個計數無法區分不同的 UVR，也無法跟蹤同一份 UVR 每天的情況。
- 你的 UVR 每天最多計數一次，離線時完全不計數。UVR 唯一儲存的是上次計數的日期，而且只儲存在你自己的電腦上。
- 取消勾選後，UVR 就不再計數。
請注意：每天的數字在 UVR 的 GitHub 頁面上公開，任何人都可以檢視。</translation>
    </message>
    <message>
      <source>One of the songs is shorter than 3 seconds, too short for AutoMashup to find its beat and key. Please use a longer song.</source>
      <translation>有歌曲短於 3 秒，無法識別節拍等資訊。</translation>
    </message>
    <message>
      <source>One of the two files is silent, so Matchering has nothing to measure. Please check that the target and the reference both have sound in them, then try again.</source>
      <translation>其中一個檔案為靜音，Matchering 無法測量，請檢查音訊。</translation>
    </message>
    <message>
      <source>One of these songs is no longer in the list. Click Suggest again.</source>
      <translation>某首歌已移出列表，請重新點選「推薦」。</translation>
    </message>
    <message>
      <source>Only one song is the main track. It plays from start to finish, and the other songs are layered into it. The first song you add is the main track. Once your songs are analyzed, AutoMashup may pick one that suits better, and it tells you. Click Main on a song and your choice stays.
The main track has no Mute, Solo or Level, because it is always played whole.</source>
      <translation>僅一首歌作為主軌完整播放，其餘歌曲以片段形式疊加。</translation>
    </message>
    <message>
      <source>Only the "{param}" parameters fit it, so they are selected. You only need to choose the Primary Stem.</source>
      <translation>只匹配引數「{param}」，已自動選擇。請繼續指定主分軌。</translation>
    </message>
    <message>
      <source>Only the parameters that fit it are listed. "{param}" is the most common of them, so it is selected as a guess. If the model sounds wrong, change it here and try the next one.</source>
      <translation>僅列出相容引數，預設選擇最常見的「{param}」。</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>開啟</translation>
    </message>
    <message>
      <source>Open Advanced Controls on the main window</source>
      <translation>在主視窗展開高階控制</translation>
    </message>
    <message>
      <source>Open Application Directory</source>
      <translation>開啟應用目錄</translation>
    </message>
    <message>
      <source>Open Download Center</source>
      <translation>開啟下載中心</translation>
    </message>
    <message>
      <source>Open Download Page</source>
      <translation>開啟下載頁面</translation>
    </message>
    <message>
      <source>Open Error Log</source>
      <translation>開啟錯誤日誌</translation>
    </message>
    <message>
      <source>Open File</source>
      <translation>開啟檔案</translation>
    </message>
    <message>
      <source>Open Help Guide</source>
      <translation>開啟幫助指南</translation>
    </message>
    <message>
      <source>Open Input Directory</source>
      <translation>開啟輸入目錄</translation>
    </message>
    <message>
      <source>Open Input Folder Button:
Open the directory containing the selected input audio file(s).</source>
      <translation>開啟所選輸入音訊所在的資料夾。</translation>
    </message>
    <message>
      <source>Open Link</source>
      <translation>開啟連結</translation>
    </message>
    <message>
      <source>Open Link to Model</source>
      <translation>開啟模型連結</translation>
    </message>
    <message>
      <source>Open Location</source>
      <translation>開啟所在位置</translation>
    </message>
    <message>
      <source>Open Log Folder</source>
      <translation>開啟日誌資料夾</translation>
    </message>
    <message>
      <source>Open Model Directory</source>
      <translation>開啟模型目錄</translation>
    </message>
    <message>
      <source>Open Model Folder</source>
      <translation>開啟模型資料夾</translation>
    </message>
    <message>
      <source>Open Model Page</source>
      <translation>開啟模型頁面</translation>
    </message>
    <message>
      <source>Open Models Folder</source>
      <translation>開啟模型資料夾</translation>
    </message>
    <message>
      <source>Open Output Folder</source>
      <translation>開啟輸出資料夾</translation>
    </message>
    <message>
      <source>Open Output Folder Button:
Open the selected output folder.</source>
      <translation>開啟當前選中的輸出資料夾。</translation>
    </message>
    <message>
      <source>Open Page</source>
      <translation>開啟頁面</translation>
    </message>
    <message>
      <source>Open Settings File</source>
      <translation>開啟設定檔案</translation>
    </message>
    <message>
      <source>Open Settings File opens the folder that holds the file named on the Settings File line.
- Your settings for this model: the settings you gave the model, with Edit Model Config or when UVR asked you for them.
- The config this model runs with: the .yaml file that describes the model, for the models that need one, such as Roformer and MDX23C models.
- Built in: UVR already knows this model's settings, so there is no file to open and the link is not available.
Note: To change a model's settings, use Edit Model Config rather than editing the file by hand.</source>
      <translation>開啟「設定檔案」所列檔案的所在資料夾。</translation>
    </message>
    <message>
      <source>Open User Data Folder</source>
      <translation>開啟使用者資料資料夾</translation>
    </message>
    <message>
      <source>Open Yaml Folder</source>
      <translation>開啟 YAML 資料夾</translation>
    </message>
    <message>
      <source>Open in AutoMashup</source>
      <translation>在自動混搭中開啟</translation>
    </message>
    <message>
      <source>Open in Settings</source>
      <translation>在設定中開啟</translation>
    </message>
    <message>
      <source>Open or close the Advanced Controls</source>
      <translation>展開或收起高階控制</translation>
    </message>
    <message>
      <source>Open the Download Center from the Settings Guide, or with Download More Models at the bottom of a model list.
1. Narrow the table with Model Family, Use Case or Search, the controls above the table.
2. Click a row to tick it. You can tick as many models as you like.
3. Press Download. Each model goes into the right models folder and is ready to use.
The controls:
- Model Family: shows All Models, or only one architecture (the type of network a model is built on), such as VR, MDX-Net, a Roformer or Demucs.
- Use Case: shows only models made for one job, such as Vocals, Instrumental, Karaoke, Multi-Stem, Specialty or Restoration. The filter menu of the model list in the main window calls the same thing Best For.
- Sort By: puts the table in catalog order, or sorts it by name, network, model type, use case, maintainer, license or status. Clicking a column header sorts by that column instead.
- Search: finds text in the model name, the network, the model type, the author, the repository and the license. With several words, it lists the models that have every word somewhere, such as "roformer vocals".
- Show installed models: also lists the models you already have, grayed out, with an Installed tag in the Status column.
- View Details: opens everything the catalog records about the selected row.
- Stop: halts a download. You can resume it later.
- Right click a row for View Details, View Source, View Model Repository and View License.
- When the maintainer of a model is shown as a link, clicking it opens that repository. UVR always asks before it opens a page outside the app.
Keys you can use while the table has focus:
- Up and Down: move from row to row.
- Space: tick or untick the current row.
- Enter: open View Details for the current row.
- The Menu key: open the right click menu of the current row.
Please Note:
- A tick stays when you sort, filter or search, even on a row the filter is hiding. The Download button counts every ticked model.
- The network, the license and the status are shown as small colored tags. Every tag also carries its text, so you never have to tell them apart by color alone.
- Rest the mouse on a model name to read a short description, when the catalog has one.
- The models used by the Audio Tools (MedleyVox, UniverSR, AudioSR, Historical Denoiser) have no use case, so Use Case will not find them. Choose them with Model Family instead.
- Downloading needs an internet connection. Offline, you still see the model list that came with UVR.</source>
      <translation>從設定指南或模型列表底部的「下載更多模型」開啟下載中心。</translation>
    </message>
    <message>
      <source>Open the Finished Results player when processing completes</source>
      <translation>處理完成後開啟結果播放器</translation>
    </message>
    <message>
      <source>Open the Input Manager by clicking the Select Input path, pressing Ctrl+I, or choosing Manage Inputs from the right click menu. This is the same list the main window processes.
- Add Files and Add Folder add to the list. Files you drop on the window are added too.
- Remove Selected (or the Delete key) and Clear take files off the list. The files themselves are not deleted from your computer.
- The arrow buttons, Ctrl+Up, Ctrl+Down and dragging change the order.
- Open Location, or a double click on a row, opens the file's folder.
- Done or Esc closes the window.
The waveform of the selected track is shown underneath. There you can set its In and Out points to process only part of it.</source>
      <translation>點選輸入路徑、按 Ctrl+I 或選擇「管理輸入」可開啟輸入管理器。</translation>
    </message>
    <message>
      <source>Open the config's folder</source>
      <translation>開啟配置所在資料夾</translation>
    </message>
    <message>
      <source>Open the file's folder</source>
      <translation>開啟檔案所在資料夾</translation>
    </message>
    <message>
      <source>Open the folder</source>
      <translation>開啟資料夾</translation>
    </message>
    <message>
      <source>Open the license the publisher declared for this model.</source>
      <translation>檢視釋出者宣告的模型許可證。</translation>
    </message>
    <message>
      <source>Open the page this model was published on.</source>
      <translation>開啟模型釋出頁面。</translation>
    </message>
    <message>
      <source>Open the repository this model's files are kept in.</source>
      <translation>開啟模型檔案所在倉庫。</translation>
    </message>
    <message>
      <source>Open this page in your browser?</source>
      <translation>在瀏覽器中開啟此頁面嗎？</translation>
    </message>
    <message>
      <source>Opening the version...</source>
      <translation>正在開啟版本…</translation>
    </message>
    <message>
      <source>Opens UVR's Buy Me a Coffee page in your browser.</source>
      <translation>在瀏覽器中開啟 UVR 的 Buy Me a Coffee 頁面。</translation>
    </message>
    <message>
      <source>Opens a small panel of options that run the model more than once: TTA, Shift Averaging, BigShifts and Left and Right Separately. The result is often a little cleaner, but every extra run adds time. The button shows which options are on.</source>
      <translation>開啟一個小面板，裡面的選項會讓模型執行不止一次：TTA、「移位平均」、BigShifts 和「左右聲道分開」。結果通常會更乾淨一點，但每多執行一次都會多花時間。按鈕上會顯示哪些選項已開啟。</translation>
    </message>
    <message>
      <source>Opens a window with everything the catalog records about the selected model: what it's best for, who made it, its license and its files. Use it to decide whether a model suits your job before you download it.</source>
      <translation>檢視所選模型的適用場景及目錄詳情。</translation>
    </message>
    <message>
      <source>Opens the Download Center</source>
      <translation>開啟下載中心</translation>
    </message>
    <message>
      <source>Opens the Finished Results player automatically when a run finishes, so you can listen to the stems right away.</source>
      <translation>處理完成後自動開啟結果播放器，方便試聽。</translation>
    </message>
    <message>
      <source>Opens the Settings Guide on the page with this option</source>
      <translation>跳到設定指南中此選項所在頁面</translation>
    </message>
    <message>
      <source>Opens the deeper AutoMashup settings (Matching, Layering and Flow) and each song's own controls. Everything is set for you, so you can leave it closed.</source>
      <translation>開啟自動混搭的匹配、疊加、銜接和單曲設定。</translation>
    </message>
    <message>
      <source>Opens the folder UVR is installed in and runs from. You'll rarely need it, but it's the place to look when someone helping you asks about a file that came with UVR.
Please Note: Your settings and your logs aren't kept here. Open User Data Folder, next to this button, takes you to them. Open Models Folder takes you straight to your models.</source>
      <translation>開啟 UVR 的安裝和執行目錄。</translation>
    </message>
    <message>
      <source>Opens the folder UVR runs from</source>
      <translation>開啟 UVR 執行目錄</translation>
    </message>
    <message>
      <source>Opens the folder that holds the file the chosen model runs with: your own settings for it, or its config. It is only available when the model has such a file.</source>
      <translation>開啟所選模型使用的配置檔案所在目錄。</translation>
    </message>
    <message>
      <source>Opens the folder the models live in</source>
      <translation>開啟存放模型的資料夾</translation>
    </message>
    <message>
      <source>Opens the folder where UVR keeps your models. Each model type has a folder of its own inside it.
- A model file you copy into the right folder shows up in the model list without a restart.
- Install Model does the copying for you and checks the file first, so it's the safer way.</source>
      <translation>開啟模型根目錄，各類模型都有獨立子目錄。</translation>
    </message>
    <message>
      <source>Opens the folder with everything UVR saves for you: your settings, your saved settings and ensembles, your favorites and your logs.
- Copy this folder somewhere safe to back up your setup.
- When you report a problem, the logs in this folder help find the cause.
Please Note: Close UVR before you change anything in this folder.</source>
      <translation>開啟使用者資料目錄，檢視設定和預設等。</translation>
    </message>
    <message>
      <source>Opens the folder with your settings, presets, favorites and logs</source>
      <translation>開啟設定、預設、收藏和日誌所在資料夾</translation>
    </message>
    <message>
      <source>Opens the license the publisher declared for a model, so you know what you may do with it. A red N/A in the License column means no license is on record.</source>
      <translation>檢視釋出者宣告的模型許可條件。</translation>
    </message>
    <message>
      <source>Opens the most useful settings of the chosen model or tool, right under the main controls. The ... button on the bar opens the page with all of them.</source>
      <translation>在主控制元件下方展開所選模型或工具的常用設定。</translation>
    </message>
    <message>
      <source>Opens the official UVR "Buy Me a Coffee" page in your browser for project donations!</source>
      <translation>在瀏覽器中開啟 UVR 官方的 Buy Me a Coffee 頁面，為這個專案捐贈！</translation>
    </message>
    <message>
      <source>Opens the practice controls, for playing or singing along with your stems. You can change the key of the song and repeat a part of it. Close the bar and the stems play as they were saved.</source>
      <translation>開啟練習控制，可跟隨分軌演奏或演唱。</translation>
    </message>
    <message>
      <source>Opens the repository where a model's files are stored, in your browser. Right click a row in the Download Center to find it.</source>
      <translation>在瀏覽器中開啟模型檔案倉庫。</translation>
    </message>
    <message>
      <source>Opens the settings UVR keeps for the chosen model, such as which stem it produces or which config file it uses. Known models are set up for you, so only change these if a model gives silence, noise or an error.</source>
      <translation>檢視所選模型的分軌型別等設定。</translation>
    </message>
    <message>
      <source>Opens the web page a model was published on, in your browser. Right click a row in the Download Center to find it.</source>
      <translation>在瀏覽器中開啟模型釋出頁面。</translation>
    </message>
    <message>
      <source>Original</source>
      <translation>原始</translation>
    </message>
    <message>
      <source>Original UVR</source>
      <translation>原版 UVR</translation>
    </message>
    <message>
      <source>Other/No Other</source>
      <translation>其他 / 去除其他聲部</translation>
    </message>
    <message>
      <source>Out Channels</source>
      <translation>輸出通道</translation>
    </message>
    <message>
      <source>Out Channels (LSTM layer)</source>
      <translation>輸出通道（LSTM 層）</translation>
    </message>
    <message>
      <source>Out of Memory</source>
      <translation>記憶體不足</translation>
    </message>
    <message>
      <source>Out point</source>
      <translation>出點</translation>
    </message>
    <message>
      <source>Output</source>
      <translation>輸出</translation>
    </message>
    <message>
      <source>Output Ceiling</source>
      <translation>輸出電平上限</translation>
    </message>
    <message>
      <source>Output Ceiling is not used with Use Limiter and Normalize Result both off</source>
      <translation>限幅器和結果歸一化均關閉時，輸出上限不生效</translation>
    </message>
    <message>
      <source>Output Folder</source>
      <translation>輸出資料夾</translation>
    </message>
    <message>
      <source>Output Format</source>
      <translation>輸出格式</translation>
    </message>
    <message>
      <source>Output Is Silent or Noisy</source>
      <translation>輸出靜音或有噪聲</translation>
    </message>
    <message>
      <source>Output Levels</source>
      <translation>輸出電平</translation>
    </message>
    <message>
      <source>Output Levels and Files</source>
      <translation>輸出電平與檔案</translation>
    </message>
    <message>
      <source>Output Path Menu</source>
      <translation>輸出路徑選單</translation>
    </message>
    <message>
      <source>Output Stems</source>
      <translation>輸出分軌</translation>
    </message>
    <message>
      <source>Output or Permission Problem</source>
      <translation>輸出或許可權問題</translation>
    </message>
    <message>
      <source>Output path is not writable. Using default save path...
</source>
      <translation>輸出路徑不可寫，正在使用預設儲存路徑…
</translation>
    </message>
    <message>
      <source>Overlap</source>
      <translation>重疊</translation>
    </message>
    <message>
      <source>Overlap (Apollo)</source>
      <translation>重疊（Apollo）</translation>
    </message>
    <message>
      <source>Overlap (Demucs)</source>
      <translation>重疊（Demucs）</translation>
    </message>
    <message>
      <source>Overlap (MDX-Net)</source>
      <translation>重疊（MDX-Net）</translation>
    </message>
    <message>
      <source>Overlap (MDX23C, Roformer, SCNet, Bandit)</source>
      <translation>重疊（MDX23C、Roformer、SCNet、Bandit）</translation>
    </message>
    <message>
      <source>PRIMARY AUDIO</source>
      <translation>主音訊</translation>
    </message>
    <message>
      <source>PROCESSING</source>
      <translation>處理</translation>
    </message>
    <message>
      <source>Pad to Longest</source>
      <translation>補齊至最長</translation>
    </message>
    <message>
      <source>Pair {0} has no {1} file yet, so it will be skipped.</source>
      <translation>第 {0} 對缺少 {1} 檔案，將跳過。</translation>
    </message>
    <message>
      <source>Pairs {0} and {1} have no {2} file yet, so they will be skipped.</source>
      <translation>第 {0} 和第 {1} 對缺少 {2} 檔案，將跳過。</translation>
    </message>
    <message>
      <source>Pairs {0} to {1} have no {2} file yet, so they will be skipped.</source>
      <translation>第 {0} 至第 {1} 對缺少 {2} 檔案，將跳過。</translation>
    </message>
    <message>
      <source>Pan: center (double click to center)</source>
      <translation>聲像居中（雙擊可居中）</translation>
    </message>
    <message>
      <source>Pan: left {0}</source>
      <translation>聲像向左 {0}</translation>
    </message>
    <message>
      <source>Pan: right {0}</source>
      <translation>聲像向右 {0}</translation>
    </message>
    <message>
      <source>Part Level</source>
      <translation>聲部電平</translation>
    </message>
    <message>
      <source>Part of this model cannot run on the Apple GPU (MPS), and UVR could not work around it, so the run stopped.

You can run the model on the CPU instead. It is slower, but the result is the same. To do that, turn off GPU Conversion in Run Options whenever you use this model.</source>
      <translation>此模型部分功能無法在 Apple GPU（MPS）執行，相容處理失敗，任務已停止。請關閉 GPU 加速，改用 CPU。</translation>
    </message>
    <message>
      <source>Part of this model cannot run on the Apple GPU (MPS). UVR attempted its compatibility path and ran the model again on the CPU, which failed as well.

Please do the following:

1. Try a different Segment Size, then run it again.
2. If it still fails, try another model.

The Error Log has both errors. If this happens again, please report it and attach the Error Log.</source>
      <translation>Apple GPU（MPS）相容處理及 CPU 重試均失敗。請調整分段大小或更換模型。詳情見錯誤日誌。</translation>
    </message>
    <message>
      <source>Part of this model cannot run on your graphics card (GPU), and UVR could not work around it, so the run stopped.

You can run the model on the CPU instead. It is slower, but the result is the same. To do that, turn off GPU Conversion in Run Options whenever you use this model.</source>
      <translation>顯示卡不支援此模型的部分操作，任務已停止。請關閉 GPU 加速，改用 CPU。</translation>
    </message>
    <message>
      <source>Part of this model cannot run on your graphics card (GPU), so UVR ran the model again on the CPU, and that run failed as well.

Please do the following:

1. Try a different Segment Size, then run it again.
2. If it still fails, try another model.

The Error Log has both errors. If this happens again, please report it and attach the Error Log.</source>
      <translation>顯示卡不相容，改用 CPU 後仍失敗。請調整分段大小或更換模型。詳情見錯誤日誌。</translation>
    </message>
    <message>
      <source>Passes per file</source>
      <translation>每個檔案處理次數</translation>
    </message>
    <message>
      <source>Paste</source>
      <translation>貼上</translation>
    </message>
    <message>
      <source>Paste Path</source>
      <translation>貼上路徑</translation>
    </message>
    <message>
      <source>Paste the link of a model's Hugging Face page.</source>
      <translation>貼上 Hugging Face 模型頁面連結。</translation>
    </message>
    <message>
      <source>Paste the link of a model's Hugging Face page. UVR reads the page's uvr.json, then downloads and installs the model for you.</source>
      <translation>貼上模型頁面連結。UVR 會讀取 uvr.json 並下載所需檔案。</translation>
    </message>
    <message>
      <source>Paste the link of a model's page on huggingface.co. A link to the page, a folder or one of its files all work.</source>
      <translation>貼上 huggingface.co 上的模型頁面、資料夾或檔案連結。</translation>
    </message>
    <message>
      <source>Pause</source>
      <translation>暫停</translation>
    </message>
    <message>
      <source>Pause (Space)</source>
      <translation>暫停（空格）</translation>
    </message>
    <message>
      <source>Per Stem</source>
      <translation>逐分軌</translation>
    </message>
    <message>
      <source>Percussive</source>
      <translation>打擊樂</translation>
    </message>
    <message>
      <source>Performance</source>
      <translation>效能</translation>
    </message>
    <message>
      <source>Performance Profile</source>
      <translation>效能方案</translation>
    </message>
    <message>
      <source>Phase</source>
      <translation>相位</translation>
    </message>
    <message>
      <source>Phase Correlation</source>
      <translation>相位相關</translation>
    </message>
    <message>
      <source>Phase Lamination</source>
      <translation>相位聯動</translation>
    </message>
    <message>
      <source>Phase Remix</source>
      <translation>相位混音</translation>
    </message>
    <message>
      <source>Phase Rotate</source>
      <translation>相位旋轉</translation>
    </message>
    <message>
      <source>Phase Shifts</source>
      <translation>相位偏移</translation>
    </message>
    <message>
      <source>Phase Swapper</source>
      <translation>相位替換</translation>
    </message>
    <message>
      <source>Phase Swapper and Matchering write their WAV files with WAV Type on the General page of the Settings Guide. It's the same setting the separations use. It only matters when the output format is WAV, and has no effect on FLAC or MP3.
- PCM_16: 16 bit, CD quality, the smallest files. The default, and fine for most listening.
- PCM_24: 24 bit, the usual precision in a studio. A good pick if you will keep editing the file.
- PCM_32 and PCM_U8: 32 bit and 8 bit. You will rarely need these.
- 32-bit Float and 64-bit Float: keep the result exactly as calculated, including peaks louder than full scale (the loudest level a normal file can hold) that would otherwise be clipped.</source>
      <translation>相位替換和 Matchering 按一般頁所選的 WAV 型別儲存。</translation>
    </message>
    <message>
      <source>Phase Swapper needs two files with audio in them. One of the two files is empty.</source>
      <translation>相位替換需要兩個含音訊的檔案，其中一個為空。</translation>
    </message>
    <message>
      <source>Phase is the timing of the waves that make up a sound. When a stem's phase drifts away from the original mix, the stem can sound hollow, or leave leftover sound behind when you subtract it from the mix. The Phase Swapper keeps the volume of every frequency in your file and borrows the phase from a file you trust.
1. Target Audio: choose the file you want to repair.
2. Reference Audio: choose the file whose phase you trust, usually the original mix or a cleaner version.
3. Set the Low Cutoff and the High Cutoff, then press Start Processing.
How the blend works:
- Below the Low Cutoff, the target keeps most of its own phase.
- Above the High Cutoff, the target takes most of the reference's phase.
- Between the two, it moves gradually from one to the other.
- Scale Factor, under Advanced Controls, sets how strong the swap is.
Please Note: If the two files have different sample rates, the reference is converted to the target's rate. The result is saved under the target's name with _(Corrected) added.</source>
      <translation>相位指的是組成聲音的各個波在時間上的位置。當某個分軌的相位偏離了原始混音，這個分軌聽起來可能會發空，或者從混音中減去它時會留下殘餘的聲音。「相位交換」會保留你檔案中每個頻率的音量，並從你信得過的檔案那裡借用相位。
1. 目標音訊：選擇你要修復的檔案。
2. 參考音訊：選擇相位可信的檔案，通常是原始混音或更乾淨的版本。
3. 設定「低截止頻率」和「高截止頻率」，然後點選「開始處理」。
混合方式：
- 低於「低截止頻率」的部分，目標檔案基本保留自己的相位。
- 高於「高截止頻率」的部分，目標檔案基本採用參考檔案的相位。
- 兩者之間，會從一種逐漸過渡到另一種。
- 「高階控制」下的「縮放係數」決定交換的強度。
請注意：如果兩個檔案的取樣率不同，參考檔案會被轉換成目標檔案的取樣率。結果會以目標檔案的名稱加上 _(Corrected) 儲存。</translation>
    </message>
    <message>
      <source>Pick a model, open its link in your browser and save the file into the folder shown. Yaml configs go next to the models in the config folder.</source>
      <translation>選擇模型，在瀏覽器中開啟連結，將檔案儲存到指定資料夾。</translation>
    </message>
    <message>
      <source>Pick another audio file for this track</source>
      <translation>為此軌選擇其他音訊檔案</translation>
    </message>
    <message>
      <source>Pick your songs with Select Input, the folder for the results with Select Output and a model in Choose Model. Then press Start Processing, and the separated parts of the song are saved to your output folder.</source>
      <translation>選擇輸入歌曲、輸出資料夾和模型，然後開始處理。</translation>
    </message>
    <message>
      <source>Picks what Matchering copies from the reference: its loudness and its tone, only its loudness, or only its tone. Loudness and Tone is the default.</source>
      <translation>選擇同時匹配響度和音色，或只匹配其中一項。</translation>
    </message>
    <message>
      <source>Picks which audio tool to use: merge files, change speed or pitch, line up two versions of a song, match key and tempo, remix songs, master to a reference, fix phase, restore or upscale audio, split two voices, clean up an old recording, or write a song's notes to a MIDI file.</source>
      <translation>選擇合併、變速、變調或對齊等音訊工具。</translation>
    </message>
    <message>
      <source>Place items in "models/Demucs_Models/v3_v4_repo" directory.</source>
      <translation>請放入 models/Demucs_Models/v3_v4_repo 目錄。</translation>
    </message>
    <message>
      <source>Place models in "models/Demucs_Models" directory.</source>
      <translation>請將模型放入 models/Demucs_Models 目錄。</translation>
    </message>
    <message>
      <source>Place models in "models/MDX_Net_Models" directory.</source>
      <translation>請將模型放入 models/MDX_Net_Models 目錄。</translation>
    </message>
    <message>
      <source>Place models in "models/VR_Models" directory.</source>
      <translation>請將模型放入 models/VR_Models 目錄。</translation>
    </message>
    <message>
      <source>Plan: {plan}</source>
      <translation>方案：{plan}</translation>
    </message>
    <message>
      <source>Play</source>
      <translation>播放</translation>
    </message>
    <message>
      <source>Play the Remix</source>
      <translation>播放混音</translation>
    </message>
    <message>
      <source>Play the range (Space)</source>
      <translation>播放所選範圍（空格）</translation>
    </message>
    <message>
      <source>Play the sound while dragging across a waveform</source>
      <translation>拖動波形時播放聲音</translation>
    </message>
    <message>
      <source>Play to where the part ends, then click Set B.</source>
      <translation>播放至片段末尾，然後點選「設定 B」。</translation>
    </message>
    <message>
      <source>Playback starts one bar before the part, so you hear it come in over the main track. Use these two buttons to check every part of a version quickly, without listening to the whole song.</source>
      <translation>從片段前一小節開始播放，方便試聽聲部的進入效果。</translation>
    </message>
    <message>
      <source>Playing in the original key</source>
      <translation>正在以原調播放</translation>
    </message>
    <message>
      <source>Playing in {0} ({1} semitones)</source>
      <translation>正在以 {0} 播放（{1} 個半音）</translation>
    </message>
    <message>
      <source>Playing {0} semitones from the original key</source>
      <translation>當前相對原調移動 {0} 個半音</translation>
    </message>
    <message>
      <source>Plays a short chime when a run completes, and a different one when it fails or is stopped. That way you can step away during a long batch of songs and still know when it is done.</source>
      <translation>完成時播放短提示音，失敗或停止時播放另一種提示音。</translation>
    </message>
    <message>
      <source>Plays a sound when a run finishes, and a different one when it fails or is stopped.</source>
      <translation>完成與失敗或停止時使用不同的提示音。</translation>
    </message>
    <message>
      <source>Plays the version on screen. Click the waveform to jump to any moment, or drag along it.</source>
      <translation>播放當前版本。點選或拖動波形可定位。</translation>
    </message>
    <message>
      <source>Please Note: UVR has a second installer for NVIDIA cards that supports this one.</source>
      <translation>提示：UVR 另有支援此顯示卡的 NVIDIA 專用安裝包。</translation>
    </message>
    <message>
      <source>Please Note: {what} clipped by {peak_db:.1f} dB ({holder}). The Limiter, Normalize Output or 32-bit Float WAV prevents this.</source>
      <translation>注意：{what} 削波 {peak_db:.1f} dB（{holder}）。可使用限幅器、輸出歸一化或 32 位浮點 WAV 避免削波。</translation>
    </message>
    <message>
      <source>Please choose a MIDI model.</source>
      <translation>請選擇 MIDI 模型。</translation>
    </message>
    <message>
      <source>Please choose a MedleyVox model.</source>
      <translation>請選擇 MedleyVox 模型。</translation>
    </message>
    <message>
      <source>Please choose a UniverSR model.</source>
      <translation>請選擇 UniverSR 模型。</translation>
    </message>
    <message>
      <source>Please choose a VR, MDX-Net or Apollo model first. Demucs models have no settings to edit.</source>
      <translation>請先選擇 VR、MDX-Net 或 Apollo 模型。Demucs 沒有可編輯的設定。</translation>
    </message>
    <message>
      <source>Please choose a config file.</source>
      <translation>請選擇配置檔案。</translation>
    </message>
    <message>
      <source>Please choose a denoiser model.</source>
      <translation>請選擇降噪模型。</translation>
    </message>
    <message>
      <source>Please choose a model param or click 'Cancel'.</source>
      <translation>請選擇模型引數或點選「取消」。</translation>
    </message>
    <message>
      <source>Please choose a model to continue.</source>
      <translation>請選擇模型以繼續。</translation>
    </message>
    <message>
      <source>Please choose a model!</source>
      <translation>請選擇模型！</translation>
    </message>
    <message>
      <source>Please choose a model.</source>
      <translation>請選擇模型。</translation>
    </message>
    <message>
      <source>Please choose an Apollo model.</source>
      <translation>請選擇 Apollo 模型。</translation>
    </message>
    <message>
      <source>Please choose an AudioSR model.</source>
      <translation>請選擇 AudioSR 模型。</translation>
    </message>
    <message>
      <source>Please enter a sample rate.</source>
      <translation>請輸入取樣率。</translation>
    </message>
    <message>
      <source>Please enter a stem name.</source>
      <translation>請輸入分軌名。</translation>
    </message>
    <message>
      <source>Please wait for the install to finish.</source>
      <translation>請等待安裝完成。</translation>
    </message>
    <message>
      <source>Please wait...</source>
      <translation>請稍候…</translation>
    </message>
    <message>
      <source>Polarity</source>
      <translation>極性</translation>
    </message>
    <message>
      <source>Polarity: Track B is inverted against Track A, flipping it</source>
      <translation>B 軌相對 A 軌極性相反，正在反轉</translation>
    </message>
    <message>
      <source>Polarity: inverted</source>
      <translation>極性已反轉</translation>
    </message>
    <message>
      <source>Polarity: normal</source>
      <translation>極性正常</translation>
    </message>
    <message>
      <source>Positive Phase</source>
      <translation>正相位</translation>
    </message>
    <message>
      <source>Post-Process</source>
      <translation>後處理</translation>
    </message>
    <message>
      <source>Post-Process (VR)</source>
      <translation>後處理（VR）</translation>
    </message>
    <message>
      <source>Post-Process Threshold</source>
      <translation>後處理閾值</translation>
    </message>
    <message>
      <source>Post-Process Threshold (VR)</source>
      <translation>後處理閾值（VR）</translation>
    </message>
    <message>
      <source>Post-Process doesn't run another model. It edits the result in long passages that are almost entirely one stem (one separated part, such as the vocals or the instrumental).
- Most VR models make the instrumental first. Where such a model finds no clear vocals for a while, the whole passage goes to the instrumental, and the vocal track is silent there.
- This removes bleed, which is instrument sound leaking into the vocal track, between vocal phrases.
Please Note: It can also remove quiet vocals, breaths and reverb tails. Off by default. It has no effect on VR6 models.</source>
      <translation>後處理直接清理結果中幾乎無人聲的長片段，無需額外模型。</translation>
    </message>
    <message>
      <source>Practice</source>
      <translation>練習</translation>
    </message>
    <message>
      <source>Practice Key</source>
      <translation>練習調性</translation>
    </message>
    <message>
      <source>Practice Loop</source>
      <translation>練習迴圈</translation>
    </message>
    <message>
      <source>Practice is off. The stems play as they were saved.</source>
      <translation>練習模式已關閉，按儲存時的原樣播放。</translation>
    </message>
    <message>
      <source>Practice turns the Finished Results player into a play along tool. Click the Practice bar under the stems to open it. Close the bar and Practice is off: the stems play exactly as they were saved. Your key and your loop come back when you open it again.
- Key: the key UVR found for the song, marked (detected). The detection is good but not perfect. If it is not right, pick the right key from the list. This only changes the names you see.
- Transpose: moves the whole song up or down, one semitone at a time, from -12 to +12. The speed stays the same. The key beside it is the key you are now playing in.
- Loop: repeats the part between A and B. Play the song, click Set A where the part starts and Set B where it ends. The song goes back to A and the part repeats. The part is shaded on every waveform. With no A and B, the whole song repeats.
- Clear: removes A and B and turns Loop off.
Keys (while the Practice bar is open):
- Up and Down: transpose up or down one semitone.
- 0: back to the original key.
- A and B: set the start and the end of the loop.
- L: turn Loop on or off.
- 1 to 9: mute or unmute stem 1 to 9, counted from the top.
Alt+click or Ctrl+click on a stem's S plays that stem alone, with the Practice bar open or shut.
Please Note:
- A new key takes about 10 seconds to prepare for a 4 minute song on a fast computer, longer for a long song, a lot of stems or a slower computer. The number beside Transpose counts up while it is prepared. The song keeps playing in the old key and switches at the same spot when the new one is ready.
- Drums are not transposed. They have no key, and they sound best left alone.
- Vocals keep their natural tone when they are moved.
- The further you move from the original key, the less natural it sounds. Up to 3 or 4 semitones either way is usually fine.
- Export Mix saves what you hear. With Transpose set, the exported mix is in the new key and its name says so. Export Mix always saves the whole song, not just the loop.
- Your stems on disk are never changed.
- Transpose needs Rubber Band, which comes with UVR.</source>
      <translation>點選練習欄可在結果播放器中跟唱或跟奏。</translation>
    </message>
    <message>
      <source>Pre-process &amp; Vocal Split</source>
      <translation>預處理與人聲拆分</translation>
    </message>
    <message>
      <source>Pre-process Model</source>
      <translation>預處理模型</translation>
    </message>
    <message>
      <source>Pre-process Model for a Model</source>
      <translation>單個模型的預處理設定</translation>
    </message>
    <message>
      <source>Pre-process Model for this model: {choice}.</source>
      <translation>此模型的預處理選擇：{choice}。</translation>
    </message>
    <message>
      <source>Pre-process Model: not used for {model}, because it is a vocal model.</source>
      <translation>{model} 是人聲模型，跳過預處理。</translation>
    </message>
    <message>
      <source>Pre-process Model: not used for {model}, because it is not an instrument model or a multi-stem model. To use it anyway, set the model's Pre-process Model choice to Always on the Installed Models page.</source>
      <translation>{model} 不是樂器或多分軌模型，跳過預處理。</translation>
    </message>
    <message>
      <source>Pre-process Model: not used for {model}, because its Pre-process Model choice is Never.</source>
      <translation>{model} 的預處理選項為「從不」，已跳過。</translation>
    </message>
    <message>
      <source>Pre-process Model: not used for {model}, because the chosen stem is Vocals or Instrumental.</source>
      <translation>{model} 選擇了人聲或伴奏分軌，跳過預處理。</translation>
    </message>
    <message>
      <source>Pre-process Model: {demucs_pre_proc_model} is selected but is not installed or has no settings. The model works on the whole song in this run. Install it, or turn the Pre-process Model off.</source>
      <translation>所選預處理模型 {demucs_pre_proc_model} 未安裝或缺少配置。</translation>
    </message>
    <message>
      <source>Pre-process Model: {pre_proc} runs first, and {model} works on its instrumental.</source>
      <translation>先執行 {pre_proc}，再由 {model} 處理其伴奏。</translation>
    </message>
    <message>
      <source>Pre-process model ({pm}: {m}) cache loaded.
</source>
      <translation>預處理模型（{pm}：{m}）快取已載入。
</translation>
    </message>
    <message>
      <source>Precise</source>
      <translation>精確</translation>
    </message>
    <message>
      <source>Preparing {0}...</source>
      <translation>正在準備 {0}…</translation>
    </message>
    <message>
      <source>Preserve Formants</source>
      <translation>保留共振峰</translation>
    </message>
    <message>
      <source>Preserve source metadata</source>
      <translation>保留原始檔後設資料</translation>
    </message>
    <message>
      <source>Press the Play button beside Start Processing, or Ctrl+R, to open the Finished Results player on the stems from your last run.
- Each stem has its own waveform, with Mute, Solo, a pan and a volume.
- All stems play together. Click or drag on any waveform to move them all to that spot.
- Under the stems: Play or Pause, Stop and the master volume.
- Above them: the Track picker and the Previous track and Next track buttons, for a run of several songs. An Output group picker appears when the run made more than one set of files.
Keys:
- Space: play or pause.
- Left and Right: move by 5 seconds, or 30 with Shift.
- Home and End: jump to the start or the end.
- Esc: close the player.
- Alt+click or Ctrl+click on S: hear that stem alone.
To play or sing along, open the Practice bar under the stems. You can change the key of the song and repeat a part of it.
Note: To have the player open by itself when a run finishes, turn on the switch for it on the General page of the Settings Guide.</source>
      <translation>點選「開始處理」旁的播放按鈕或按 Ctrl+R 開啟結果播放器。</translation>
    </message>
    <message>
      <source>Previous Part and Next Part</source>
      <translation>上一片段和下一片段</translation>
    </message>
    <message>
      <source>Previous part</source>
      <translation>上一片段</translation>
    </message>
    <message>
      <source>Previous track</source>
      <translation>上一軌</translation>
    </message>
    <message>
      <source>Previous version</source>
      <translation>上一版本</translation>
    </message>
    <message>
      <source>Primary Stem</source>
      <translation>主分軌</translation>
    </message>
    <message>
      <source>Primary Stem Only</source>
      <translation>僅主分軌</translation>
    </message>
    <message>
      <source>Process Left and Right Separately</source>
      <translation>左右聲道分開處理</translation>
    </message>
    <message>
      <source>Process Log</source>
      <translation>處理日誌</translation>
    </message>
    <message>
      <source>Process Progress: {percent}%</source>
      <translation>處理進度 {percent}%</translation>
    </message>
    <message>
      <source>Process Running</source>
      <translation>任務正在執行</translation>
    </message>
    <message>
      <source>Process complete
</source>
      <translation>處理完成
</translation>
    </message>
    <message>
      <source>Process failed, please see error log
</source>
      <translation>處理失敗，請檢視錯誤日誌
</translation>
    </message>
    <message>
      <source>Process starting... </source>
      <translation>正在開始處理… </translation>
    </message>
    <message>
      <source>Process the whole track again</source>
      <translation>重新處理整條音軌</translation>
    </message>
    <message>
      <source>Processes only a short clip of each track instead of the whole song. Use it to try a model or a setting quickly before the real run.</source>
      <translation>每首歌只處理一小段，方便測試模型和設定。</translation>
    </message>
    <message>
      <source>Processing (AudioSR)</source>
      <translation>處理方式（AudioSR）</translation>
    </message>
    <message>
      <source>Processing (MedleyVox)</source>
      <translation>處理方式（MedleyVox）</translation>
    </message>
    <message>
      <source>Processing Ranges</source>
      <translation>處理範圍</translation>
    </message>
    <message>
      <source>Processing complete: {0} file(s) written</source>
      <translation>處理完成，已寫入 {0} 個檔案</translation>
    </message>
    <message>
      <source>Processing failed: {0}</source>
      <translation>處理失敗：{0}</translation>
    </message>
    <message>
      <source>Processing files... 
</source>
      <translation>正在處理檔案… 
</translation>
    </message>
    <message>
      <source>Processing in Progress</source>
      <translation>正在處理</translation>
    </message>
    <message>
      <source>Processing progress</source>
      <translation>處理進度</translation>
    </message>
    <message>
      <source>Processing started: {0} file(s)</source>
      <translation>已開始處理 {0} 個檔案</translation>
    </message>
    <message>
      <source>Processing stopped</source>
      <translation>處理已停止</translation>
    </message>
    <message>
      <source>Processing...</source>
      <translation>正在處理…</translation>
    </message>
    <message>
      <source>Processing... </source>
      <translation>正在處理… </translation>
    </message>
    <message>
      <source>Programs, Runtimes and Fonts</source>
      <translation>程式、執行環境與字型</translation>
    </message>
    <message>
      <source>Published by {0}</source>
      <translation>由 {0} 釋出</translation>
    </message>
    <message>
      <source>Published model</source>
      <translation>已釋出模型</translation>
    </message>
    <message>
      <source>Puts UVR's logs and its crash report in one zip file, so you can send it when you report a problem.
- UVR asks where to save the file. It suggests your Desktop.
- A short text file inside says which version of UVR made it and on what kind of computer.
- Your settings are included, so the problem can be repeated. Your Windows user name is taken out of every path.
Please Note: The logs name the files and folders you processed. Look inside the zip first if that matters to you.</source>
      <translation>將 UVR 日誌與崩潰報告打包為 ZIP，方便反饋問題。</translation>
    </message>
    <message>
      <source>Puts every setting back to its default, after a confirmation. The input list and the output folder stay.</source>
      <translation>經確認後恢復預設設定，保留輸入列表和輸出位置。</translation>
    </message>
    <message>
      <source>Puts every setting in UVR back to its default, the look of the window included (theme, language and text size).
- UVR asks you to confirm first.
- Your input files and your output folder stay as they are. Your saved settings, your saved ensembles and your models aren't touched.
- It can't be used while UVR is processing.
Please Note: To reset one part only, use the ... button on the Advanced Controls bar.</source>
      <translation>恢復全部預設設定，包括主題、語言和文本大小。</translation>
    </message>
    <message>
      <source>Puts only the settings on this page back to their defaults. The other pages stay the way you set them.</source>
      <translation>僅重置本頁設定，其他頁面保持不變。</translation>
    </message>
    <message>
      <source>Puts only this part of UVR back to its default settings. Everything else stays the way you set it.</source>
      <translation>僅重置本節，其他內容保持不變。</translation>
    </message>
    <message>
      <source>Putting one song in the key and tempo of another.</source>
      <translation>讓一首歌匹配另一首歌的調性和速度。</translation>
    </message>
    <message>
      <source>Quality</source>
      <translation>質量</translation>
    </message>
    <message>
      <source>Quality (Change Pitch)</source>
      <translation>質量（變調）</translation>
    </message>
    <message>
      <source>Quality (Faster or Finer)</source>
      <translation>質量（快速或更精細）</translation>
    </message>
    <message>
      <source>Quick</source>
      <translation>快速</translation>
    </message>
    <message>
      <source>RATE</source>
      <translation>速率</translation>
    </message>
    <message>
      <source>REFERENCE AUDIO</source>
      <translation>參考音訊</translation>
    </message>
    <message>
      <source>Range...</source>
      <translation>範圍…</translation>
    </message>
    <message>
      <source>Ranges: Track A from {start_a}, Track B from {start_b} (the offset above is between the ranges)</source>
      <translation>範圍：A 軌從 {start_a} 開始，B 軌從 {start_b} 開始（以上偏移基於所選範圍）</translation>
    </message>
    <message>
      <source>Rate (Time Stretch)</source>
      <translation>速率（時間拉伸）</translation>
    </message>
    <message>
      <source>Raw Error Details</source>
      <translation>原始錯誤詳情</translation>
    </message>
    <message>
      <source>Read from the model</source>
      <translation>從模型讀取</translation>
    </message>
    <message>
      <source>Read from the weights: STFT {0} points, hop {1}.</source>
      <translation>從權重讀取：STFT {0} 點，幀移 {1}。</translation>
    </message>
    <message>
      <source>Read from the weights: {0} model, window {1}, capacity {2}/{3}.</source>
      <translation>從權重讀取：{0} 模型，視窗 {1}，容量 {2}/{3}。</translation>
    </message>
    <message>
      <source>Reading the file...</source>
      <translation>正在讀取檔案…</translation>
    </message>
    <message>
      <source>Reading the page...</source>
      <translation>正在讀取頁面…</translation>
    </message>
    <message>
      <source>Reads the page's uvr.json and shows you what the model is before anything is downloaded.</source>
      <translation>先讀取頁面的 uvr.json，顯示模型資訊，確認後再下載。</translation>
    </message>
    <message>
      <source>Ready</source>
      <translation>就緒</translation>
    </message>
    <message>
      <source>Ready to install.</source>
      <translation>可以安裝。</translation>
    </message>
    <message>
      <source>Recommended</source>
      <translation>推薦</translation>
    </message>
    <message>
      <source>Recommended. AutoMashup finds the key of every song and moves each remix track by the smallest step that makes it fit the main track's key. When a plain change of speed already lands in a fitting key, it uses that instead, which sounds the most natural.
Turn it off to keep every song in its own key. Only parts that already fit are placed then, so the remix may get fewer parts.</source>
      <translation>推薦。自動識別各曲調性，以儘量少的移調匹配主軌。</translation>
    </message>
    <message>
      <source>Recycle Bin</source>
      <translation>回收站</translation>
    </message>
    <message>
      <source>Reduce motion</source>
      <translation>減少動態效果</translation>
    </message>
    <message>
      <source>Reduce motion turns off every animation, for anyone who finds motion distracting or uncomfortable.
- The Advanced Controls open and close at once instead of sliding.
- The banner shows a still picture.
- The Play button doesn't animate.</source>
      <translation>關閉介面動畫，減少視覺干擾。</translation>
    </message>
    <message>
      <source>Reduces the faint noise some MDX-Net models leave in their output. Standard is the usual choice. Denoise Model adds a cleanup model and needs UVR-DeNoise-Lite installed. Both take longer.</source>
      <translation>減輕部分 MDX-Net 模型輸出中的微弱噪聲，通常使用標準模式。</translation>
    </message>
    <message>
      <source>Reference</source>
      <translation>參考</translation>
    </message>
    <message>
      <source>Refresh List</source>
      <translation>重新整理列表</translation>
    </message>
    <message>
      <source>Refreshing the model list...</source>
      <translation>正在重新整理模型列表…</translation>
    </message>
    <message>
      <source>Remix</source>
      <translation>混音</translation>
    </message>
    <message>
      <source>Remix Amount</source>
      <translation>混音量</translation>
    </message>
    <message>
      <source>Remix Drums</source>
      <translation>混入鼓聲</translation>
    </message>
    <message>
      <source>Remix Verses</source>
      <translation>混合主歌</translation>
    </message>
    <message>
      <source>Remix in AutoMashup</source>
      <translation>在自動混搭中混音</translation>
    </message>
    <message>
      <source>Remix of {main}.</source>
      <translation>{main} 的混音。</translation>
    </message>
    <message>
      <source>Remix or Main Track</source>
      <translation>混音或主軌</translation>
    </message>
    <message>
      <source>Remix progress</source>
      <translation>混音進度</translation>
    </message>
    <message>
      <source>Remix track</source>
      <translation>混音軌</translation>
    </message>
    <message>
      <source>Remix track, left out</source>
      <translation>混音軌（已排除）</translation>
    </message>
    <message>
      <source>Remix waveform</source>
      <translation>混音波形</translation>
    </message>
    <message>
      <source>Remixed with {names}</source>
      <translation>已與 {names} 混音</translation>
    </message>
    <message>
      <source>Remixes one song with parts of other songs. The main track plays from start to finish, and parts of the other songs are matched to its key and tempo and layered into its choruses and drops.</source>
      <translation>主軌從頭到尾播放，疊加其他歌曲中的片段。</translation>
    </message>
    <message>
      <source>Remove</source>
      <translation>移除</translation>
    </message>
    <message>
      <source>Remove Alias</source>
      <translation>移除別名</translation>
    </message>
    <message>
      <source>Remove Saved Ensemble</source>
      <translation>刪除已儲存的整合方案</translation>
    </message>
    <message>
      <source>Remove Selected</source>
      <translation>移除所選</translation>
    </message>
    <message>
      <source>Remove all {0} files from both lists?</source>
      <translation>從兩個列表中移除全部 {0} 個檔案嗎？</translation>
    </message>
    <message>
      <source>Remove every file from both lists</source>
      <translation>清空兩個列表</translation>
    </message>
    <message>
      <source>Remove from Favorites</source>
      <translation>取消收藏</translation>
    </message>
    <message>
      <source>Remove the saved settings of every {0} model you set up yourself?

Those models will ask for their settings again the next time they are used. The model files, their configs and their aliases stay where they are. This cannot be undone.</source>
      <translation>刪除你為所有 {0} 模型儲存的設定嗎？下次使用時需要重新設定。</translation>
    </message>
    <message>
      <source>Remove the selected source</source>
      <translation>移除所選來源</translation>
    </message>
    <message>
      <source>Remove this stage</source>
      <translation>移除此階段</translation>
    </message>
    <message>
      <source>Remove {0}</source>
      <translation>移除 {0}</translation>
    </message>
    <message>
      <source>Remove {0} from Favorites</source>
      <translation>取消收藏 {0}</translation>
    </message>
    <message>
      <source>Remove {0}...</source>
      <translation>移除 {0}...</translation>
    </message>
    <message>
      <source>Removes A and B and turns Loop off.</source>
      <translation>清除 A 和 B 標記並關閉迴圈。</translation>
    </message>
    <message>
      <source>Removes a set of settings you saved. Choose it in the list, then click the button.</source>
      <translation>在列表中選擇已儲存的預設，然後點選此按鈕刪除。</translation>
    </message>
    <message>
      <source>Removes an ensemble you saved. Choose it in the list, then click the button.</source>
      <translation>選中已儲存的整合方案後點擊此按鈕刪除。</translation>
    </message>
    <message>
      <source>Removes everything above this frequency before Apollo hears the file, so Apollo rebuilds the top end from scratch. It helps when the top end of the file is damaged. Off is right for most files.</source>
      <translation>在把檔案交給 Apollo 之前，先去掉這個頻率以上的所有內容，讓 Apollo 從頭重建高頻。檔案的高頻受損時，這樣做會有幫助。大多數檔案用「關」就好。</translation>
    </message>
    <message>
      <source>Removes the hiss, crackle and rumble from an old recording, such as a transfer of a 78 rpm record. The results are saved as &lt;name&gt;_(Denoised) and &lt;name&gt;_(Noise).</source>
      <translation>去除老錄音中的嘶聲、爆裂聲和低頻隆隆聲。輸出為 &lt;name&gt;_(Denoised) 和 &lt;name&gt;_(Noise)。</translation>
    </message>
    <message>
      <source>Render Quality</source>
      <translation>渲染質量</translation>
    </message>
    <message>
      <source>Rendering</source>
      <translation>渲染</translation>
    </message>
    <message>
      <source>Rendering this version again...</source>
      <translation>正在重新渲染此版本…</translation>
    </message>
    <message>
      <source>Repeats a part of the song so you can practice it.
- Set A and Set B mark the part. It is shaded on every waveform.
- Loop on: the part repeats. Loop off: the song plays on, and the A and B lines stay so the part is not lost.
- With no A and B set, the whole song repeats. With only A set, the song repeats from A to its end.
- When you click Set B, the song goes back to A and the part starts repeating.
- Click on a waveform after B and the song plays on from there. Click before A and it plays into the loop.
- L turns Loop on or off while the Practice bar is open.</source>
      <translation>用「設定 A」和「設定 B」標記片段，反覆播放以便練習。</translation>
    </message>
    <message>
      <source>Repeats the part between A and B until you turn it off. With no A and B set, the whole song repeats.</source>
      <translation>迴圈播放 A 至 B 之間的片段。未設起止點時迴圈整曲。</translation>
    </message>
    <message>
      <source>Replace</source>
      <translation>替換</translation>
    </message>
    <message>
      <source>Replaced {name}.</source>
      <translation>已替換 {name}。</translation>
    </message>
    <message>
      <source>Report After a Crash</source>
      <translation>崩潰報告</translation>
    </message>
    <message>
      <source>Report Issue</source>
      <translation>反饋問題</translation>
    </message>
    <message>
      <source>Report a Problem...</source>
      <translation>反饋問題…</translation>
    </message>
    <message>
      <source>Report issues on the UVR GitHub page, which is linked under Resources. Include the error log, the model, the workflow and your operating system.</source>
      <translation>請通過資源頁的 GitHub 連結反饋，並附上錯誤資訊。</translation>
    </message>
    <message>
      <source>Report issues on the UVR GitHub page. The link is under Resources. Please include:
- The Error Log, and the Process Log when a run was slow.
- The model and the workflow you used.
- Your operating system and your graphics card.</source>
      <translation>請前往資源頁連結的 UVR GitHub 頁面反饋，附上日誌和復現步驟。</translation>
    </message>
    <message>
      <source>Reporting an Issue</source>
      <translation>如何反饋問題</translation>
    </message>
    <message>
      <source>Resample</source>
      <translation>重取樣</translation>
    </message>
    <message>
      <source>Resample doesn't use Rubber Band. Choose Faster or Finer in Quality to use this option.</source>
      <translation>重取樣不使用 Rubber Band。請將質量設為快速或更精細。</translation>
    </message>
    <message>
      <source>Reset All Settings to Default</source>
      <translation>恢復所有預設設定</translation>
    </message>
    <message>
      <source>Reset Fine Tuning</source>
      <translation>重置微調</translation>
    </message>
    <message>
      <source>Reset Mix</source>
      <translation>重置混音</translation>
    </message>
    <message>
      <source>Reset Parameters</source>
      <translation>重置引數</translation>
    </message>
    <message>
      <source>Reset Settings</source>
      <translation>重置設定</translation>
    </message>
    <message>
      <source>Reset Settings Confirmation</source>
      <translation>確認重置設定</translation>
    </message>
    <message>
      <source>Reset These Settings</source>
      <translation>重置這些設定</translation>
    </message>
    <message>
      <source>Reset This Page</source>
      <translation>重置本頁</translation>
    </message>
    <message>
      <source>Reset This Page is at the bottom of each page of the Settings Guide that has settings.
- UVR asks you to confirm first and lists exactly what will be reset.
- A few settings appear on more than one page, like TTA and Shift Averaging. The list tells you when one is shared, because it goes back to its default on every page.
- On the General page, the theme, language, text size, accessibility options and Use Input Folder stay as they are, and the output format goes back to WAV.
- On the Secondary Models and Pre-process &amp; Vocal Split pages, the models you chose are cleared.
- Your input files, your output folder and your saved settings are never changed.
- It can't be used while UVR is processing.
Please Note: To put every setting in UVR back to its default, use Reset All Settings to Default on the General page.</source>
      <translation>設定指南各設定頁底部的「重置本頁」只恢復當前頁的預設值。</translation>
    </message>
    <message>
      <source>Reset This Part to Defaults</source>
      <translation>本節恢復預設</translation>
    </message>
    <message>
      <source>Reset Weights</source>
      <translation>重置權重</translation>
    </message>
    <message>
      <source>Reset the {0} Page</source>
      <translation>重置「{0}」頁</translation>
    </message>
    <message>
      <source>Reset to Default</source>
      <translation>恢復預設</translation>
    </message>
    <message>
      <source>Reset {0} to Defaults</source>
      <translation>將 {0} 恢復為預設值</translation>
    </message>
    <message>
      <source>Resources</source>
      <translation>資源</translation>
    </message>
    <message>
      <source>Restart Application</source>
      <translation>重啟應用</translation>
    </message>
    <message>
      <source>Restart Confirmation</source>
      <translation>確認重啟</translation>
    </message>
    <message>
      <source>Restart to Update</source>
      <translation>重啟以更新</translation>
    </message>
    <message>
      <source>Restart to Update closes UVR, installs the update and opens UVR again. Your settings and models stay just as they are. Or press Later to keep working, and it installs when you close UVR.</source>
      <translation>「重啟以更新」會關閉 UVR，安裝更新，然後重新開啟 UVR。你的設定和模型都會保持原樣。你也可以點選「稍後」繼續工作，更新會在你關閉 UVR 時安裝。</translation>
    </message>
    <message>
      <source>Restoration</source>
      <translation>修復</translation>
    </message>
    <message>
      <source>Restore Default Output Path</source>
      <translation>恢復預設輸出路徑</translation>
    </message>
    <message>
      <source>Restores a damaged or band limited track.</source>
      <translation>修復受損或頻帶受限的音軌。</translation>
    </message>
    <message>
      <source>Restores the track a second time with left and right swapped, then averages the two results. It can sound a little cleaner, but it doubles the time.</source>
      <translation>交換左右聲道再次修復，再對兩次結果取平均。</translation>
    </message>
    <message>
      <source>Retry on CPU</source>
      <translation>改用 CPU 重試</translation>
    </message>
    <message>
      <source>Retrying on the CPU: {0} file(s), GPU Conversion off for this run.</source>
      <translation>正在用 CPU 重試 {0} 個檔案，本次關閉 GPU 加速。</translation>
    </message>
    <message>
      <source>Right click a row in the Download Center, or press the Menu key, and choose View Source. The page the model was published on opens in your browser.
- Use it to read the author's notes, look for newer versions and credit the author.
- UVR shows you the address and asks before it opens the page. Cancel is the default answer, so nothing opens unless you choose Open.
- The View Details window has the same button and also names the author.
- View Source is grayed out for a model with no known page.</source>
      <translation>在下載中心右鍵點選條目或按選單鍵，選擇「檢視來源」。確認後將在瀏覽器開啟模型釋出頁，可查閱作者說明和新版本。</translation>
    </message>
    <message>
      <source>Right click for the source page and the license</source>
      <translation>右鍵檢視來源頁面和許可證</translation>
    </message>
    <message>
      <source>Right click the Select Output row for more choices: save next to each song, save or restore a default folder, open the folder, or copy and paste its path.</source>
      <translation>右鍵點選輸出欄可選擇儲存到輸入目錄、設定或恢復預設路徑。</translation>
    </message>
    <message>
      <source>Roformer</source>
      <translation>Roformer</translation>
    </message>
    <message>
      <source>Roformer &amp; MDX23C</source>
      <translation>Roformer 與 MDX23C</translation>
    </message>
    <message>
      <source>Roformer Model</source>
      <translation>Roformer 模型</translation>
    </message>
    <message>
      <source>Roll Back</source>
      <translation>回退</translation>
    </message>
    <message>
      <source>Rubber Band</source>
      <translation>Rubber Band</translation>
    </message>
    <message>
      <source>Rubber Band Library</source>
      <translation>Rubber Band 庫</translation>
    </message>
    <message>
      <source>Rubber Band did not finish the new key</source>
      <translation>Rubber Band 未能完成移調</translation>
    </message>
    <message>
      <source>Rubber Band was not found. This tool cannot run until it is installed.</source>
      <translation>未找到 Rubber Band，安裝後才能執行此工具。</translation>
    </message>
    <message>
      <source>Run ONNX models with ONNX Runtime</source>
      <translation>使用 ONNX Runtime 執行 ONNX 模型</translation>
    </message>
    <message>
      <source>Run Options</source>
      <translation>執行選項</translation>
    </message>
    <message>
      <source>Run Options is the small button just to the right of Start Processing. Its two switches apply to every workflow.
- GPU Conversion: runs the models on your graphics card, which is many times faster than the processor. It's grayed out when no supported card was found (the Performance entry has more).
- Sample Mode: processes a short clip of each track instead of the whole song, so you can judge a model or a setting in seconds.
Rest the mouse on the button to see what's on: CPU or GPU, and the clip length.</source>
      <translation>「執行選項」是「開始處理」右側的小按鈕。</translation>
    </message>
    <message>
      <source>Running inference (pre-process model)...</source>
      <translation>正在推理（預處理模型）…</translation>
    </message>
    <message>
      <source>Running inference (secondary model for {stem})...</source>
      <translation>正在推理（{stem} 的輔助模型）…</translation>
    </message>
    <message>
      <source>Running inference (secondary model)...</source>
      <translation>正在推理（輔助模型）…</translation>
    </message>
    <message>
      <source>Running inference...</source>
      <translation>正在推理…</translation>
    </message>
    <message>
      <source>Running one model on your songs: choosing the model, choosing what is saved, and saving your settings.</source>
      <translation>單模型分離流程，包括選擇模型、輸出內容和儲存設定。</translation>
    </message>
    <message>
      <source>Running several models on one song and merging their results, so the mistakes of one model are covered by the others.</source>
      <translation>對同一音樂執行多個模型併合並結果，減少單個模型的誤差。</translation>
    </message>
    <message>
      <source>Runs Demucs several times, each time with the song moved slightly in time, and averages the results to even out small mistakes. Each shift is another full run, so keep the number low if you do not have a graphics card. The default is 2.</source>
      <translation>每次略微移動歌曲的時間位置，多次執行 Demucs 並取平均。</translation>
    </message>
    <message>
      <source>Runs several pairs of files in one go. You fill two lists, the files pair up by their position in the lists, and each file can have its own range.</source>
      <translation>按兩個列表中的位置配對，一次處理多對檔案。</translation>
    </message>
    <message>
      <source>Runs the alignment from UVR5, with its own set of controls. Use it when you need to repeat a result you made in UVR5.</source>
      <translation>使用 UVR5 的對齊流程和控制選項，便於復現舊結果。</translation>
    </message>
    <message>
      <source>Runs the chosen Pre-process Model before the main model, so the main model works on an instrumental with the vocals already removed. Off by default.</source>
      <translation>先執行預處理模型，讓主模型處理去掉人聲的伴奏。</translation>
    </message>
    <message>
      <source>Runs the chosen workflow on every song in your input list and saves the results to the output folder.</source>
      <translation>對輸入列表中的每首歌執行所選流程，並儲存結果。</translation>
    </message>
    <message>
      <source>Runs the model a second time to win back parts of the music it mistakenly placed in the vocals. Try it when an instrumental sounds muddy or hollow. It takes two to three times as long.</source>
      <translation>再次執行模型，恢復被誤分到人聲中的樂器聲。</translation>
    </message>
    <message>
      <source>Runs the model on slightly altered copies of the song and averages the results, which often sounds a little cleaner. It takes two to three times as long, so it is best saved for a final pass.</source>
      <translation>稍微改變輸入，多次執行模型後取平均。</translation>
    </message>
    <message>
      <source>Runs the model on the left channel and then on the right channel, each as its own mono song, and puts the two results back together into a stereo file. Try it when a model has trouble with a song's stereo mix, such as a lead vocal panned to one side. It takes about twice as long.</source>
      <translation>先在左聲道上執行模型，再在右聲道上執行，各自當作單聲道歌曲處理，然後把兩個結果合回一個立體聲檔案。如果模型處理不好歌曲的立體聲混音，例如主唱被聲像偏到一側，可以試試它。耗時大約是原來的兩倍。</translation>
    </message>
    <message>
      <source>Runs the model several times with the song moved in time and averages the results, which evens out small mistakes. Standard does this for Demucs models only, with their Shifts setting, and BigShifts works with most model types. If you are unsure, keep Standard.</source>
      <translation>多次移動輸入的時間位置，執行模型並取平均。</translation>
    </message>
    <message>
      <source>Runs the models on your graphics card (GPU) instead of the processor, which is many times faster. Leave it on whenever it's available.</source>
      <translation>使用顯示卡（GPU）加速模型計算。</translation>
    </message>
    <message>
      <source>Runs the original MDX-Net models in a different engine, ONNX Runtime, instead of PyTorch. Off is the default and is how UVR5 ran them. If a model fails to load or sounds wrong with it on, turn it off again.</source>
      <translation>使用 ONNX Runtime 執行原版 MDX-Net 模型，替代 PyTorch。</translation>
    </message>
    <message>
      <source>SAVED ENSEMBLES</source>
      <translation>已儲存的整合方案</translation>
    </message>
    <message>
      <source>SCALE FACTOR</source>
      <translation>縮放係數</translation>
    </message>
    <message>
      <source>SCNet</source>
      <translation>SCNet</translation>
    </message>
    <message>
      <source>SCNet Huge 4 Stem.</source>
      <translation>SCNet Huge 四分軌。</translation>
    </message>
    <message>
      <source>SECONDARY AUDIO</source>
      <translation>輔助音訊</translation>
    </message>
    <message>
      <source>SEED</source>
      <translation>隨機種子</translation>
    </message>
    <message>
      <source>SEGMENT</source>
      <translation>分段長度</translation>
    </message>
    <message>
      <source>SEGMENT SIZE</source>
      <translation>分段大小</translation>
    </message>
    <message>
      <source>SELECT SAVED SETTINGS</source>
      <translation>選擇已儲存的設定</translation>
    </message>
    <message>
      <source>SEMITONES</source>
      <translation>半音數</translation>
    </message>
    <message>
      <source>STEREO</source>
      <translation>立體聲</translation>
    </message>
    <message>
      <source>Sample Clip Duration</source>
      <translation>試聽片段時長</translation>
    </message>
    <message>
      <source>Sample Mode</source>
      <translation>試聽模式</translation>
    </message>
    <message>
      <source>Sample Mode ({0}s)</source>
      <translation>試聽模式（{0} 秒）</translation>
    </message>
    <message>
      <source>Sample Mode takes a clip from about a third of the way into each track, where the chorus often is, and processes only that. Use it to compare models or settings in seconds, then turn it off for the real run.
- The switch is in Run Options beside Start Processing, and on the General page of the Settings Guide.
- Clip Duration on the General page sets how long the clip is.
- To choose the part yourself, set In and Out on the track's waveform in the Input Manager. That range is what gets processed, whether Sample Mode is on or not.</source>
      <translation>片段模式會從每條音軌大約三分之一處（副歌常在這個位置）擷取一小段，只處理這一段。用它可以在幾秒鐘內比較模型或設定，正式處理時再把它關閉。
- 這個開關位於「開始處理」旁邊的「執行選項」中，也在「設定指南」的「一般」頁面上。
- 「一般」頁面上的「片段時長」決定這一段有多長。
- 想自己選擇要處理的部分，就在「輸入管理器」中這條音軌的波形上設定入點和出點。無論片段模式是否開啟，處理的都是這個範圍。</translation>
    </message>
    <message>
      <source>Sample Rate</source>
      <translation>取樣率</translation>
    </message>
    <message>
      <source>Sample Rate (Historical Denoiser)</source>
      <translation>取樣率（老錄音降噪）</translation>
    </message>
    <message>
      <source>Sample Rate (VR6)</source>
      <translation>取樣率（VR6）</translation>
    </message>
    <message>
      <source>Sampling</source>
      <translation>取樣</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>儲存</translation>
    </message>
    <message>
      <source>Save Aligned Track</source>
      <translation>儲存對齊軌</translation>
    </message>
    <message>
      <source>Save All Outputs</source>
      <translation>儲存所有輸出</translation>
    </message>
    <message>
      <source>Save Current Ensemble</source>
      <translation>儲存當前整合方案</translation>
    </message>
    <message>
      <source>Save Current Output Path as Default</source>
      <translation>將當前輸出路徑設為預設</translation>
    </message>
    <message>
      <source>Save Current Settings</source>
      <translation>儲存當前設定</translation>
    </message>
    <message>
      <source>Save De-mudder Blend</source>
      <translation>儲存去渾濁混合結果</translation>
    </message>
    <message>
      <source>Save Ensemble</source>
      <translation>儲存整合方案</translation>
    </message>
    <message>
      <source>Save Error Log</source>
      <translation>儲存錯誤日誌</translation>
    </message>
    <message>
      <source>Save Instrumental Mixture</source>
      <translation>儲存伴奏混合音訊</translation>
    </message>
    <message>
      <source>Save Language Template...</source>
      <translation>儲存語言模板...</translation>
    </message>
    <message>
      <source>Save Log...</source>
      <translation>儲存日誌…</translation>
    </message>
    <message>
      <source>Save Logs for Support</source>
      <translation>儲存支援日誌</translation>
    </message>
    <message>
      <source>Save Logs for Support...</source>
      <translation>儲存支援日誌…</translation>
    </message>
    <message>
      <source>Save Process Log</source>
      <translation>儲存處理日誌</translation>
    </message>
    <message>
      <source>Save Remix</source>
      <translation>儲存混音</translation>
    </message>
    <message>
      <source>Save Remix runs in the main window like every Audio Tool, so you get the console, the Process Log and Stop, and your output settings apply (the format, Normalize Output and the limiter).
- The file is the version on screen, exactly as you heard it before those output settings.
- The first version is named _(AutoMashup), the others get a number, such as _(AutoMashup 2).
- If a file with that name is already there, UVR asks what to do. Nothing is replaced without asking.
Start Processing in the main window saves the same remix.</source>
      <translation>儲存混音時會在主視窗執行任務，可通過控制台和處理日誌檢視進度。</translation>
    </message>
    <message>
      <source>Save Report</source>
      <translation>儲存報告</translation>
    </message>
    <message>
      <source>Save Split Vocal Instrumentals</source>
      <translation>儲存拆分人聲後的伴奏</translation>
    </message>
    <message>
      <source>Save to Input Path</source>
      <translation>儲存到輸入路徑</translation>
    </message>
    <message>
      <source>Saved Ensemble</source>
      <translation>已儲存的整合方案</translation>
    </message>
    <message>
      <source>Saved Ensembles</source>
      <translation>已儲存的整合方案</translation>
    </message>
    <message>
      <source>Saved Ensembles lists the ensembles you've saved. A saved ensemble remembers the stem pair, the algorithm and the ticked models.
- Choose a name to load that ensemble.
- Save Ensemble: saves the current setup under a name you give it.
- Clear Selection(s): unticks every model.
Note for UVR5 users: Saved ensembles from UVR5 load without any changes. UVR5 called this list Ensemble Options.</source>
      <translation>列出已儲存的整合方案，每個方案會記住分軌組合等設定。</translation>
    </message>
    <message>
      <source>Saved Setting</source>
      <translation>已儲存的預設</translation>
    </message>
    <message>
      <source>Saved Settings</source>
      <translation>已儲存的設定</translation>
    </message>
    <message>
      <source>Saved Settings and Ensembles</source>
      <translation>預設與整合方案</translation>
    </message>
    <message>
      <source>Saved Settings and Ensembles (nothing new)</source>
      <translation>預設與整合方案（無新增）</translation>
    </message>
    <message>
      <source>Saved Settings and Ensembles ({0} new)</source>
      <translation>預設與整合方案（新增 {0} 個）</translation>
    </message>
    <message>
      <source>Saved as {name}.</source>
      <translation>已另存為 {name}。</translation>
    </message>
    <message>
      <source>Saved as {written_as}: {name} already exists.</source>
      <translation>已另存為 {written_as}，因為 {name} 已存在。</translation>
    </message>
    <message>
      <source>Saved as {written_as}: {name} is an input of this run, so it was not replaced.</source>
      <translation>已另存為 {written_as}，因為 {name} 是本次輸入檔案，已保留原檔案。</translation>
    </message>
    <message>
      <source>Saved ensemble "{0}".</source>
      <translation>已儲存整合方案「{0}」。</translation>
    </message>
    <message>
      <source>Saved model settings cannot be cleared while UVR is processing. Please wait for the process to finish, or stop it, then try again.</source>
      <translation>處理期間無法清除模型設定，請等待任務完成。</translation>
    </message>
    <message>
      <source>Saved settings "{0}".</source>
      <translation>已儲存設定「{0}」。</translation>
    </message>
    <message>
      <source>Saved settings for {0}.</source>
      <translation>已儲存 {0} 的設定。</translation>
    </message>
    <message>
      <source>Saved {name} ({count} notes).</source>
      <translation>已儲存 {name}（{count} 個音符）。</translation>
    </message>
    <message>
      <source>Saved: {0}</source>
      <translation>已儲存：{0}</translation>
    </message>
    <message>
      <source>Saved: {name}</source>
      <translation>已儲存：{name}</translation>
    </message>
    <message>
      <source>Saves UVR's logs and crash report as one zip file you can send when you report a problem. The logs name the files and folders you processed.</source>
      <translation>將日誌和崩潰報告儲存為一個 ZIP 檔案，便於反饋問題。</translation>
    </message>
    <message>
      <source>Saves nothing when the two tracks match poorly or an echo is detected, and tells you why, rather than saving a misleading file. When off, the files are saved with a warning.</source>
      <translation>若匹配度低或檢測到回聲，則不儲存並說明原因。</translation>
    </message>
    <message>
      <source>Saves only this stem and skips the other file. Use it when you only need one of the two.</source>
      <translation>僅儲存此分軌，跳過另一軌。</translation>
    </message>
    <message>
      <source>Saves the instrumental you are hearing, at the De-mudder amount you set, as a new file next to the saved one. The amount is in its name. Nothing is replaced.</source>
      <translation>按當前去渾濁強度，將正在試聽的伴奏另存為新檔案。</translation>
    </message>
    <message>
      <source>Saves the outputs in a folder named after the model, with a folder for each song inside it. Useful when you try several models on the same songs.</source>
      <translation>按模型名建立資料夾，並在其中按歌曲分別儲存結果。</translation>
    </message>
    <message>
      <source>Saves the outputs in the same folder as the input file, instead of in your output folder.</source>
      <translation>將結果儲存到各輸入檔案所在目錄。</translation>
    </message>
    <message>
      <source>Saves the version you are hearing to your output folder, under the main track's name with _(AutoMashup).</source>
      <translation>將當前試聽版本按主軌名稱儲存至輸出資料夾。</translation>
    </message>
    <message>
      <source>Saves your current settings under a name, or loads a set you saved before. This makes it easy to switch between setups you use often.</source>
      <translation>命名並儲存當前設定，或載入之前的預設。</translation>
    </message>
    <message>
      <source>Saving inverted track... </source>
      <translation>正在儲存反相音軌… </translation>
    </message>
    <message>
      <source>Saving {stem} stem...</source>
      <translation>正在儲存 {stem} 分軌…</translation>
    </message>
    <message>
      <source>Scale</source>
      <translation>比例</translation>
    </message>
    <message>
      <source>Scale Factor</source>
      <translation>縮放係數</translation>
    </message>
    <message>
      <source>Search</source>
      <translation>搜尋</translation>
    </message>
    <message>
      <source>Search songs</source>
      <translation>搜尋歌曲</translation>
    </message>
    <message>
      <source>Search the guide</source>
      <translation>搜尋指南</translation>
    </message>
    <message>
      <source>Secondary Model</source>
      <translation>輔助模型</translation>
    </message>
    <message>
      <source>Secondary Model Scale</source>
      <translation>輔助模型混合比例</translation>
    </message>
    <message>
      <source>Secondary Model: {secondary_model_name} is selected but is not installed or has no settings. It is left out of this run, so nothing is blended with the primary model. Install it, or set the secondary model to No Model.</source>
      <translation>所選輔助模型 {secondary_model_name} 未安裝或缺少設定。</translation>
    </message>
    <message>
      <source>Secondary Models</source>
      <translation>輔助模型</translation>
    </message>
    <message>
      <source>Secondary Phase</source>
      <translation>次相位</translation>
    </message>
    <message>
      <source>Secondary Stem</source>
      <translation>次分軌</translation>
    </message>
    <message>
      <source>Secondary model ({pm}: {m}) cache loaded.
</source>
      <translation>輔助模型（{pm}：{m}）快取已載入。
</translation>
    </message>
    <message>
      <source>Seconds</source>
      <translation>秒</translation>
    </message>
    <message>
      <source>Section Length</source>
      <translation>段落長度</translation>
    </message>
    <message>
      <source>Secure connection to {host} failed: {text}</source>
      <translation>與 {host} 建立安全連線失敗：{text}</translation>
    </message>
    <message>
      <source>See how to get this model from its page and bring it into UVR.</source>
      <translation>檢視如何從這個模型的頁面獲取它，並把它匯入 UVR。</translation>
    </message>
    <message>
      <source>Seed (AudioSR)</source>
      <translation>隨機種子（AudioSR）</translation>
    </message>
    <message>
      <source>Seed (UniverSR)</source>
      <translation>隨機種子（UniverSR）</translation>
    </message>
    <message>
      <source>Segment</source>
      <translation>分段長度</translation>
    </message>
    <message>
      <source>Segment (Demucs)</source>
      <translation>分段長度（Demucs）</translation>
    </message>
    <message>
      <source>Segment Default</source>
      <translation>預設分段</translation>
    </message>
    <message>
      <source>Segment Default (MDX23C and Roformer)</source>
      <translation>預設分段（MDX23C 和 Roformer）</translation>
    </message>
    <message>
      <source>Segment Size</source>
      <translation>分段大小</translation>
    </message>
    <message>
      <source>Segment Size (MDX-Net, MDX23C and Roformer)</source>
      <translation>分段大小（MDX-Net、MDX23C 和 Roformer）</translation>
    </message>
    <message>
      <source>Segment Size and De-mudder</source>
      <translation>分段大小與去渾濁</translation>
    </message>
    <message>
      <source>Segment Size is set manually. Processing one chunk at a time.</source>
      <translation>已手動設定分段大小，將逐塊處理。</translation>
    </message>
    <message>
      <source>Segmented</source>
      <translation>分段</translation>
    </message>
    <message>
      <source>Segments</source>
      <translation>分段</translation>
    </message>
    <message>
      <source>Select All</source>
      <translation>全選</translation>
    </message>
    <message>
      <source>Select Audio</source>
      <translation>選擇音訊</translation>
    </message>
    <message>
      <source>Select Audio File</source>
      <translation>選擇音訊檔案</translation>
    </message>
    <message>
      <source>Select Audio Files</source>
      <translation>選擇音訊檔案</translation>
    </message>
    <message>
      <source>Select Config File</source>
      <translation>選擇配置檔案</translation>
    </message>
    <message>
      <source>Select Download</source>
      <translation>選擇下載項</translation>
    </message>
    <message>
      <source>Select Files...</source>
      <translation>選擇檔案…</translation>
    </message>
    <message>
      <source>Select Folder...</source>
      <translation>選擇資料夾…</translation>
    </message>
    <message>
      <source>Select Input</source>
      <translation>選擇輸入</translation>
    </message>
    <message>
      <source>Select Input Folder</source>
      <translation>選擇輸入資料夾</translation>
    </message>
    <message>
      <source>Select Input opens a file picker where you can choose one or more audio files. There are other ways to add songs too:
- Drop files or a folder onto the row.
- Right click the button for Select Files, Select Folder, Manage Inputs and Clear Inputs.
- Click the path, or press Ctrl+I, to open the Input Manager. It lists the files in the order they'll run, and it lets you process only part of a track.
Please Note: WAV, FLAC, OGG, AIFF and MP3 files open directly. Other formats, such as M4A, AAC, WMA, OPUS and video files, are opened with FFmpeg, a free audio and video converter. On Windows, FFmpeg comes with UVR. On other systems, you may need to install it yourself.</source>
      <translation>點選「選擇輸入」開啟檔案選擇視窗，可選一個或多個音訊檔案，也可拖入音訊。</translation>
    </message>
    <message>
      <source>Select Model</source>
      <translation>選擇模型</translation>
    </message>
    <message>
      <source>Select Model File</source>
      <translation>選擇模型檔案</translation>
    </message>
    <message>
      <source>Select Model Param</source>
      <translation>選擇模型引數</translation>
    </message>
    <message>
      <source>Select Model to Install</source>
      <translation>選擇要安裝的模型</translation>
    </message>
    <message>
      <source>Select None</source>
      <translation>取消全選</translation>
    </message>
    <message>
      <source>Select Output</source>
      <translation>選擇輸出</translation>
    </message>
    <message>
      <source>Select Output Folder</source>
      <translation>選擇輸出資料夾</translation>
    </message>
    <message>
      <source>Select Output opens a folder picker. You can also drop a folder on the row, or right click the row for more choices (the Output Path Menu entry explains them).
The dropdown at the end of the row sets the file type of the results:
- WAV: full quality and the largest files.
- FLAC: exactly the same quality as WAV in smaller files.
- MP3: the smallest files, with some loss of quality.
The finer settings for each type (the WAV bit depth, the MP3 bitrate and the FLAC compression level) are on the General page of the Settings Guide, which the wrench button opens.
Note: A file that already exists is never overwritten without asking you first.</source>
      <translation>選擇儲存結果的資料夾，也可將資料夾拖到此欄或右鍵檢視更多選項。</translation>
    </message>
    <message>
      <source>Select Saved Settings</source>
      <translation>選擇已儲存的設定</translation>
    </message>
    <message>
      <source>Select Saved Settings lists the sets you saved, with Save Current Settings and Reset to Default at the bottom.
- Save Current Settings: stores your settings under a name you choose.
- Loading a set: applies its settings for the kind of model you have chosen (VR, MDX-Net or Demucs), plus the settings they all share. In the Ensemble workflow it applies everything.
- Reset to Default: puts those same settings back to their defaults, the chosen model included. It doesn't ask first. To reset one part only, use the ... button on the Advanced Controls bar.
Please Note: Your list of songs, the output folder and any processing ranges are never part of a saved set. Saved settings from UVR5 load without changes.</source>
      <translation>列出已儲存的預設，也可儲存當前設定或恢復預設值。</translation>
    </message>
    <message>
      <source>Select Vocal Type to Deverb</source>
      <translation>選擇要去混響的人聲</translation>
    </message>
    <message>
      <source>Select a Folder of Stems</source>
      <translation>選擇分軌資料夾</translation>
    </message>
    <message>
      <source>Select at least two models for an ensemble.</source>
      <translation>整合至少要選擇兩個模型。</translation>
    </message>
    <message>
      <source>Select the models first.</source>
      <translation>請先選擇模型。</translation>
    </message>
    <message>
      <source>Select the required parameters to run the chosen model.</source>
      <translation>請選擇執行此模型所需的引數。</translation>
    </message>
    <message>
      <source>Select the stems for your remix. AutoMashup plays one of them from start to finish, the main track, and layers parts of the others into it. Nothing is separated again.</source>
      <translation>選擇要混音的分軌。其中一軌會作為主軌完整播放。</translation>
    </message>
    <message>
      <source>Select the stems you want to remix. The box beside a song selects its stems, and the arrow in front of it shows them one by one. The search box finds a song by its name.</source>
      <translation>勾選歌曲可選擇其分軌，展開可單獨選擇。</translation>
    </message>
    <message>
      <source>Select {0}</source>
      <translation>選擇 {0}</translation>
    </message>
    <message>
      <source>Selected GPU: {0}</source>
      <translation>所選 GPU：{0}</translation>
    </message>
    <message>
      <source>Selected Model Placement Path</source>
      <translation>所選模型存放路徑</translation>
    </message>
    <message>
      <source>Selected Track</source>
      <translation>所選音軌</translation>
    </message>
    <message>
      <source>Selected for download:</source>
      <translation>已選擇下載：</translation>
    </message>
    <message>
      <source>Selects that stem in every song in the list. Click it again to take them out. Select None clears everything you selected.</source>
      <translation>選中所有歌曲的同類分軌，再次點選可取消。</translation>
    </message>
    <message>
      <source>Semitones (Change Pitch)</source>
      <translation>半音數（變調）</translation>
    </message>
    <message>
      <source>Sends stems of this run to AutoMashup, the Audio Tool that remixes one song with parts of others. You choose which stems first. Nothing is separated again, and your files are not changed.</source>
      <translation>將本次分離的分軌傳送到自動混搭，與其他歌曲片段混合。</translation>
    </message>
    <message>
      <source>Separate Voices (MedleyVox)</source>
      <translation>分離人聲（MedleyVox）</translation>
    </message>
    <message>
      <source>Separates several stems at once: drums, bass, other, and more for some models.</source>
      <translation>同時分離鼓、貝斯、其他等多個聲部。</translation>
    </message>
    <message>
      <source>Separating the song again from a slightly later starting point gives the model another look at the music, and averaging those runs evens out small mistakes.
- Off: no shift averaging. The Demucs Shifts setting is ignored as well.
- Standard: the default. Demucs models use their own Shifts setting. All other models run once.
- BigShifts: jarredou's method. The whole song is moved one step further for each pass, and the part that runs past the end wraps around to the start. Every result is moved back into place, and the passes are averaged. With Demucs, it replaces the Shifts setting.
Note: BigShifts is available for MDX-Net, MDX23C, Roformer, SCNet, Bandit and Demucs models, not for VR or Apollo models.</source>
      <translation>從稍晚一點的起點再分離一次歌曲，能讓模型換個角度再聽一遍音樂。把這幾次的結果取平均，就能抹平小錯誤。
- 關：不做移位平均。Demucs 的「移位次數」設定也會被忽略。
- 標準：預設值。Demucs 模型使用它們自己的「移位次數」設定。其他模型都只執行一次。
- BigShifts：jarredou 的方法。每一遍都把整首歌再往後挪一步，超出結尾的部分會繞回到開頭。每個結果都會被挪回原位，然後把各遍的結果取平均。用於 Demucs 時，它會取代「移位次數」設定。
注意：BigShifts 適用於 MDX-Net、MDX23C、Roformer、SCNet、Bandit 和 Demucs 模型，不適用於 VR 或 Apollo 模型。</translation>
    </message>
    <message>
      <source>Separating {name} into stems for Stem-aware...</source>
      <translation>正在為分軌識別而分離 {name}…</translation>
    </message>
    <message>
      <source>Separating {name} so its drums stay out of the remix...</source>
      <translation>正在分離 {name} 以排除混音中的鼓聲…</translation>
    </message>
    <message>
      <source>Separating {name} to find where it has drums of its own...</source>
      <translation>正在分離 {name} 以定位其鼓聲…</translation>
    </message>
    <message>
      <source>Separation</source>
      <translation>分離</translation>
    </message>
    <message>
      <source>Separation Networks</source>
      <translation>分離網路</translation>
    </message>
    <message>
      <source>Separation splits a song with one model. Ensemble runs several models and combines what they find. Audio Tools holds everything else, such as merging files, changing speed or pitch, aligning tracks and restoring audio.</source>
      <translation>分離使用單個模型，整合會執行多個模型併合並結果。</translation>
    </message>
    <message>
      <source>Separation workflow</source>
      <translation>分離流程</translation>
    </message>
    <message>
      <source>Separation, Ensemble and Audio Tools</source>
      <translation>分離、整合與音訊工具</translation>
    </message>
    <message>
      <source>Set A</source>
      <translation>設定 A</translation>
    </message>
    <message>
      <source>Set Alias</source>
      <translation>設定別名</translation>
    </message>
    <message>
      <source>Set B</source>
      <translation>設定 B</translation>
    </message>
    <message>
      <source>Set In</source>
      <translation>設定入點</translation>
    </message>
    <message>
      <source>Set Model Alias</source>
      <translation>設定模型別名</translation>
    </message>
    <message>
      <source>Set Model Type</source>
      <translation>設定模型型別</translation>
    </message>
    <message>
      <source>Set Out</source>
      <translation>設定出點</translation>
    </message>
    <message>
      <source>Set by the {0} performance profile: {1}. Choose Custom in Settings &gt; General to set it yourself.</source>
      <translation>由效能方案「{0}」設為 {1}。如需手調，請在「設定 &gt; 一般」中選擇自訂。</translation>
    </message>
    <message>
      <source>Sets by hand how much louder or quieter Track B (the file being lined up) is made, in dB. It's only used when Level Matching is set to Manual.</source>
      <translation>手動設定 B 軌增益，單位為 dB。</translation>
    </message>
    <message>
      <source>Sets every stem back to 100% volume and center pan, turns Mute and Solo off, and sets the De-mudder back to 100%. The master volume and the limiter stay as they are set.</source>
      <translation>將各分軌音量恢復到 100%，聲像居中，關閉靜音和獨奏，並重置總音量。</translation>
    </message>
    <message>
      <source>Sets how far BigShifts moves the song for each pass, from 0.05 to 30 seconds. The default is 1.0.
- The second pass moves the song by one step, the third by two steps, and so on.
- A pass that would land on the same position as an earlier one is skipped.
This matters only when Shift Averaging is set to BigShifts and BigShifts Passes is 2 or more.</source>
      <translation>設定 BigShifts 每次移動的秒數，範圍 0.05 至 30 秒。</translation>
    </message>
    <message>
      <source>Sets how hard the FLAC encoder works to shrink the file. 0 is the fastest, 8 makes slightly smaller files, and the sound is identical at every level.</source>
      <translation>FLAC 壓縮級別 0 最快，8 壓縮率最高，音質相同。</translation>
    </message>
    <message>
      <source>Sets how many of the main track's choruses and drops (and verses, with Remix Verses on) get a part from the other songs. The parts are spread over the whole song, so the last chorus is not left empty.
- Light: about a third of them. The main track stays in front.
- Medium: about two thirds. A good place to start.
- Full: almost all of them.
A part is only placed where it fits well, so a remix can end up lighter than you asked for when the songs don't match well.</source>
      <translation>設定有多少副歌、高潮及啟用混合的主歌會新增聲部。</translation>
    </message>
    <message>
      <source>Sets how many passes BigShifts, jarredou's method, makes and averages, from 1 to 20. The default is 3.
- 1: a plain run, with no shift.
- Each pass takes as long as a full run. With TTA also on, each pass runs once for every TTA copy.
- Each added pass improves the result less than the one before, so a high number costs a lot of time for a small gain.
- On a very short file, a pass that would repeat an earlier one is skipped.
This applies only when Shift Averaging is set to BigShifts.</source>
      <translation>設定 jarredou 的 BigShifts 方法執行並取平均的遍數，範圍從 1 到 20。預設值為 3。
- 1：普通執行，不做移位。
- 每一遍耗時和一次完整執行一樣。如果同時開啟了 TTA，每一遍都會為每個 TTA 副本各執行一次。
- 每多加一遍，帶來的提升都比上一遍小，所以數字設得很高，會花很多時間，換來的提升卻很小。
- 檔案很短時，如果某一遍會和之前的重複，就會跳過它。
只有當「移位平均」設為 BigShifts 時才適用。</translation>
    </message>
    <message>
      <source>Sets how much of the De-mudder you hear in the instrumental. 100% is the saved file, with the full De-mudder. 0% is the instrumental without it. In between, the two are blended.</source>
      <translation>控制伴奏去渾濁混合比例。100% 為完整處理結果，0% 為未處理的伴奏。</translation>
    </message>
    <message>
      <source>Sets how much of the main model stays in the blend. At 0.9 the result is 90 percent main model and 10 percent secondary model, and at 0.5 the two are mixed evenly. Lower it the more you trust the secondary model.</source>
      <translation>設定主模型在混合中的佔比。0.9 表示保留 90% 主模型結果。</translation>
    </message>
    <message>
      <source>Sets the bit depth, meaning how precisely each sample is stored, of the WAV files this tool writes. It is the same setting as WAV Type on the General page.</source>
      <translation>設定 WAV 檔案的位深，即每個取樣點的儲存精度。</translation>
    </message>
    <message>
      <source>Sets the colors of the window. There are eleven dark themes, each with a light theme to match, and a change shows in every window right away.</source>
      <translation>設定視窗的顏色。共有十一個深色主題，每個都有對應的淺色主題，切換後每個視窗都會立即改變。</translation>
    </message>
    <message>
      <source>Sets the file type of your results. WAV is full quality, FLAC is the same quality in smaller files, and MP3 makes the smallest files.</source>
      <translation>選擇輸出格式。WAV 保留原有質量，FLAC 無損且更小，MP3 有損。</translation>
    </message>
    <message>
      <source>Sets the font of the window and the banner. The theme's colors stay as they are.</source>
      <translation>設定視窗與橫幅字型，主題顏色保持不變。</translation>
    </message>
    <message>
      <source>Sets the language of the interface. System default uses your computer's language. The change applies right away.</source>
      <translation>設定介面語言。系統預設會跟隨電腦語言。切換後立即生效，無需重啟。</translation>
    </message>
    <message>
      <source>Sets the length of the Sample Mode clip, from 1 to 120 seconds. The default of 30 seconds is enough to judge a model on a chorus. A longer clip takes longer to process, in proportion to its length.</source>
      <translation>試聽片段時長為 1 至 120 秒，預設 30 秒。</translation>
    </message>
    <message>
      <source>Sets the loudest point of every output file to the Target level, raising quiet results and lowering loud ones. Turn it on when your stems come out too quiet or too loud.</source>
      <translation>調整輸出音量，使峰值達到目標電平。</translation>
    </message>
    <message>
      <source>Sets the order of the Download Center's model table. You can sort by any column, or by use case.</source>
      <translation>按列或目錄順序排列下載中心的模型列表。</translation>
    </message>
    <message>
      <source>Sets the precision (bit depth) of WAV files. PCM_16 is CD quality and the smallest, PCM_24 is the studio standard, and 32-bit Float keeps everything the model made, even peaks louder than the maximum.</source>
      <translation>設定 WAV 位深。PCM_16 為 CD 精度，檔案較小。</translation>
    </message>
    <message>
      <source>Sets the quality of MP3 files. 320k sounds best. 128k makes small files that are still fine for most uses.</source>
      <translation>設定 MP3 音質。320k 音質較好，128k 檔案較小。</translation>
    </message>
    <message>
      <source>Settings</source>
      <translation>設定</translation>
    </message>
    <message>
      <source>Settings (UVR5's settings file could not be read)</source>
      <translation>設定（無法讀取 UVR5 設定檔案）</translation>
    </message>
    <message>
      <source>Settings (none found)</source>
      <translation>設定（未找到）</translation>
    </message>
    <message>
      <source>Settings (your chosen models, options and output folder)</source>
      <translation>設定（所選模型、選項和輸出資料夾）</translation>
    </message>
    <message>
      <source>Settings File</source>
      <translation>設定檔案</translation>
    </message>
    <message>
      <source>Settings File: {settings_file}</source>
      <translation>設定檔案：{settings_file}</translation>
    </message>
    <message>
      <source>Settings Guide</source>
      <translation>設定指南</translation>
    </message>
    <message>
      <source>Settings Test Mode</source>
      <translation>設定測試模式</translation>
    </message>
    <message>
      <source>Settings cannot be reset while UVR is processing. Please wait for the process to finish, or stop it, then try again.</source>
      <translation>處理期間無法重置設定，請等待任務完成。</translation>
    </message>
    <message>
      <source>Settings cannot be saved, loaded or reset while UVR is processing. Please wait for the process to finish, or stop it, then try again.</source>
      <translation>處理期間無法儲存、載入或重置設定，請等待任務完成。</translation>
    </message>
    <message>
      <source>Settings cannot change while UVR is processing. Please wait until it finishes, or untick Settings.</source>
      <translation>處理期間無法修改設定，請等待完成或取消勾選「設定」。</translation>
    </message>
    <message>
      <source>Settings pages</source>
      <translation>設定頁面</translation>
    </message>
    <message>
      <source>Settings: {0}</source>
      <translation>設定：{0}</translation>
    </message>
    <message>
      <source>Several yaml files beside the model could be its config. Choose the right one.</source>
      <translation>模型旁有多個可能的 YAML 配置檔案，請選擇正確的檔案。</translation>
    </message>
    <message>
      <source>Shared Settings</source>
      <translation>共享設定</translation>
    </message>
    <message>
      <source>Shift Averaging</source>
      <translation>位移平均</translation>
    </message>
    <message>
      <source>Shift Conversion Pitch</source>
      <translation>處理前移調</translation>
    </message>
    <message>
      <source>Shift Conversion Pitch and Spectral Inversion</source>
      <translation>處理前移調與頻譜反演</translation>
    </message>
    <message>
      <source>Shift Step</source>
      <translation>位移步長</translation>
    </message>
    <message>
      <source>Shifts</source>
      <translation>位移次數</translation>
    </message>
    <message>
      <source>Shifts (Demucs)</source>
      <translation>位移次數（Demucs）</translation>
    </message>
    <message>
      <source>Shifts is the averaging built into Demucs.
- For each shift, the song is moved by a random amount of up to half a second, separated, and moved back. The results are averaged, which evens out small mistakes.
- Each shift costs one full run of the model.
- From 0 to 20. The default is 2.
- It applies only when Shift Averaging, under Inference Enhancements, is set to Standard. BigShifts replaces it, and Off turns it off.</source>
      <translation>Demucs 內建的平均處理。每次隨機移動歌曲的時間位置後處理並取平均。</translation>
    </message>
    <message>
      <source>Shifts the pitch of Track A so its key note matches Track B's, by the smallest number of semitones up or down. A major song stays major, and a minor song stays minor.</source>
      <translation>按最小半音差調整 A 軌音高，使主音與 B 軌一致。</translation>
    </message>
    <message>
      <source>Shifts the pitch of the song the model hears by this many semitones, then shifts the results back to the original pitch. A few semitones up can help very deep vocals, and a few down can help very high ones.</source>
      <translation>將輸入按指定半音數移調後執行模型，再將輸出移回原調。</translation>
    </message>
    <message>
      <source>Shifts x{0}</source>
      <translation>位移 ×{0}</translation>
    </message>
    <message>
      <source>Shifts: High</source>
      <translation>位移次數：高</translation>
    </message>
    <message>
      <source>Shifts: Low</source>
      <translation>位移次數：低</translation>
    </message>
    <message>
      <source>Shifts: Maximum</source>
      <translation>位移次數：最大</translation>
    </message>
    <message>
      <source>Shifts: Medium</source>
      <translation>位移次數：中</translation>
    </message>
    <message>
      <source>Shifts: Very High</source>
      <translation>位移次數：很高</translation>
    </message>
    <message>
      <source>Shifts: Very Low</source>
      <translation>位移次數：很低</translation>
    </message>
    <message>
      <source>Short</source>
      <translation>短</translation>
    </message>
    <message>
      <source>Shortcut: {0}</source>
      <translation>快捷鍵：{0}</translation>
    </message>
    <message>
      <source>Show Favorites Only</source>
      <translation>僅顯示收藏</translation>
    </message>
    <message>
      <source>Show everything the catalog records about this model.</source>
      <translation>檢視此模型的全部目錄資訊。</translation>
    </message>
    <message>
      <source>Show installed models</source>
      <translation>顯示已安裝的模型</translation>
    </message>
    <message>
      <source>Show progress on the startup screen</source>
      <translation>在啟動畫面上顯示進度</translation>
    </message>
    <message>
      <source>Show the selected file in its folder</source>
      <translation>在資料夾中顯示所選檔案</translation>
    </message>
    <message>
      <source>Show the stems of {0}</source>
      <translation>顯示 {0} 的分軌</translation>
    </message>
    <message>
      <source>Show the whole song again ({0}). The range stays as it is.</source>
      <translation>重新顯示整首歌（{0}）。範圍保持不變。</translation>
    </message>
    <message>
      <source>Showing every model</source>
      <translation>顯示全部模型</translation>
    </message>
    <message>
      <source>Shows a bar and a short line of text on the startup screen while UVR opens. Turn it off to see only the logo and the waves.</source>
      <translation>UVR 開啟時，在啟動畫面上顯示一個進度條和一行簡短的文字。關掉它，就只會看到標誌和波浪。</translation>
    </message>
    <message>
      <source>Shows a short explanation of a control when you rest the mouse on it.</source>
      <translation>將滑鼠懸停在控制元件上可檢視簡短說明。</translation>
    </message>
    <message>
      <source>Shows what the run is doing: the file, the model, what was saved and any notes. Right click it to copy the text or clear it.</source>
      <translation>顯示正在處理的檔案、模型、儲存結果和提示。</translation>
    </message>
    <message>
      <source>Shows which of your songs and stems go well together. Choose a suggestion and AutoMashup sets it up for you. It appears when there are three or more songs in the list.</source>
      <translation>推薦適合組合的歌曲和分軌。選中推薦後可進行混搭。</translation>
    </message>
    <message>
      <source>Sign In First</source>
      <translation>需要先登入</translation>
    </message>
    <message>
      <source>Sign in</source>
      <translation>需登入</translation>
    </message>
    <message>
      <source>Sign in on the model page to download {file}, then bring it into UVR with Install Model.</source>
      <translation>先在模型頁面登入，下載 {file}，然後用「安裝模型」把它匯入 UVR。</translation>
    </message>
    <message>
      <source>Signalsmith could not be started on this computer. Rubber Band was used instead.</source>
      <translation>無法啟動 Signalsmith，已改用 Rubber Band。</translation>
    </message>
    <message>
      <source>Signalsmith doesn't use this option. Choose Rubber Band in Engine to use it.</source>
      <translation>Signalsmith 不使用此選項，請選擇 Rubber Band 引擎。</translation>
    </message>
    <message>
      <source>Silence Matching</source>
      <translation>靜音匹配</translation>
    </message>
    <message>
      <source>Silence from a newer model usually means your graphics card doesn't support Inference Mode, so turn it off. Hiss from an original MDX-Net model can be reduced with Denoise Output.</source>
      <translation>新模型輸出靜音時，可能是顯示卡不支援推理模式，請嘗試關閉它。</translation>
    </message>
    <message>
      <source>Size</source>
      <translation>大小</translation>
    </message>
    <message>
      <source>Skip</source>
      <translation>跳過</translation>
    </message>
    <message>
      <source>Skipped {name}: a file with that name already exists.</source>
      <translation>已跳過 {name}，同名檔案已存在。</translation>
    </message>
    <message>
      <source>Skipped, {label}: {reason}
</source>
      <translation>已跳過 {label}，原因是{reason}
</translation>
    </message>
    <message>
      <source>Slow</source>
      <translation>慢</translation>
    </message>
    <message>
      <source>Small</source>
      <translation>小</translation>
    </message>
    <message>
      <source>Smart Fades</source>
      <translation>智慧淡化</translation>
    </message>
    <message>
      <source>Smooth</source>
      <translation>平滑</translation>
    </message>
    <message>
      <source>Smoothing</source>
      <translation>平滑處理</translation>
    </message>
    <message>
      <source>Smooths the sound out a little more. Off is the default. Works with Faster only.</source>
      <translation>稍微柔化聲音。預設關閉，僅適用於快速模式。</translation>
    </message>
    <message>
      <source>Soft</source>
      <translation>柔和</translation>
    </message>
    <message>
      <source>Solo</source>
      <translation>獨奏</translation>
    </message>
    <message>
      <source>Solo {0}</source>
      <translation>獨奏 {0}</translation>
    </message>
    <message>
      <source>Solo. Hold Alt or Ctrl and click to hear this stem alone.</source>
      <translation>獨奏。按住 Alt 或 Ctrl 點選，只聽此分軌。</translation>
    </message>
    <message>
      <source>Some models can only be downloaded after you sign in on their page and accept their makers' terms. UVR can't do that for you, so it shows you how to get them.</source>
      <translation>有些模型要先在它們的頁面上登入，並接受作者的條款，才能下載。UVR 沒法替你做這一步，所以會告訴你怎麼獲取它們。</translation>
    </message>
    <message>
      <source>Some models split a song into several stems, the separate parts such as vocals, drums, bass and other. When you pick just one of them, UVR also writes a second file with everything except that stem. There are two ways to make it:
- On: the default. The model's other stems are added together. Anything the model did not place in any stem is left out.
- Off: the chosen stem is taken out of the song. Any mistake in the chosen stem shows up in the second file as well.</source>
      <translation>部分模型可將歌曲拆分為人聲、鼓等多個分軌。</translation>
    </message>
    <message>
      <source>Some of our models are also on MVSep.
Click the link above for a list of some of the best settings 
and model combinations recorded by fellow UVR users.
Special thanks to ZFTurbo for all his work on MVSep!</source>
      <translation>部分模型也可在 MVSep 上使用。點選上方連結檢視列表。</translation>
    </message>
    <message>
      <source>Some of them are picked right now, so those choices will be cleared.</source>
      <translation>其中有你現在選用的模型，所以這些選擇會被清除。</translation>
    </message>
    <message>
      <source>Some recordings have no high end, because they were made that way or lost it later. UniverSR creates new high frequencies for them. It works on speech, music and sound effects whose real sound stops at 4, 6, 8 or 12 kHz.
- Sound below the Input Bandwidth limit is kept. Everything above it is replaced with newly generated sound, so set the bandwidth to where the real sound in your file ends.
- The track is mixed down to mono. The result is always a 48 kHz stereo file with the same sound in both channels.
- The new high frequencies are made up by the model, not recovered from the file. They sound believable, but they are not the original.
Choose a UniverSR model first. In the Download Center, use the Model Family filter to find them. The Input Bandwidth, the sampler settings and the Seed are in the Advanced Controls drawer under the main controls.</source>
      <translation>錄音可能從一開始就缺少高頻，或在後期丟失高頻。可用超解析度工具修復。</translation>
    </message>
    <message>
      <source>Something went wrong during processing, and UVR does not have a specific explanation for this error. The run stopped, and the full details are in the Error Log.

Please do the following:

1. Try the run again.
2. If it fails the same way, try another model or another file to see whether the problem follows one of them.

If the error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log. It already includes the Process Log of your recent runs.</source>
      <translation>處理時出現未能識別的錯誤，請檢視錯誤日誌。</translation>
    </message>
    <message>
      <source>Something went wrong while bringing things over: {0}
UVR5 was not changed.</source>
      <translation>遷移時出錯：{0} UVR5 未改動。</translation>
    </message>
    <message>
      <source>Something went wrong. The details are in the Error Log.</source>
      <translation>發生錯誤，詳情請檢視錯誤日誌。</translation>
    </message>
    <message>
      <source>Sometimes a model puts parts of the music into the vocals, and the instrumental comes out muddy or hollow. The De-mudder runs the model again on an altered copy of the song (the De-mudder Method decides how that copy is made), then takes the vocals of that second run out of the song to make a new instrumental. The Vocals file stays the one from the first run.
- It works with original MDX-Net models, and with MDX23C and Roformer models that make both Vocals and Instrumental.
- It does nothing for VR Architecture and Demucs models, for vocal splitter models (the models that split vocals into lead and backing), or for MDX23C and Roformer models that make other stems.
- It adds one model run, or two with the Combine Methods method, so the separation takes two to three times as long.
- After a run in Separation, the Instrumental in the Finished Results player gets a De-mudder slider, so you can choose how much of the De-mudder you hear. See De-mudder Amount.
Please Note: The De-mudder can also let a little of the vocal back into the instrumental. Listen for it, especially in quiet parts.
Off by default. On the MDX-Net and Roformer &amp; MDX23C pages of the Settings Guide, the check box is labeled Enable De-mudder.</source>
      <translation>模型有時將樂器誤分到人聲軌，使伴奏發悶，可嘗試去渾濁。</translation>
    </message>
    <message>
      <source>Song</source>
      <translation>歌曲</translation>
    </message>
    <message>
      <source>Song {number}/{total} </source>
      <translation>歌曲 {number}/{total} </translation>
    </message>
    <message>
      <source>Songs</source>
      <translation>歌曲</translation>
    </message>
    <message>
      <source>Sort By</source>
      <translation>排序方式</translation>
    </message>
    <message>
      <source>Source {0}</source>
      <translation>來源 {0}</translation>
    </message>
    <message>
      <source>Sources</source>
      <translation>來源</translation>
    </message>
    <message>
      <source>Special Thanks</source>
      <translation>特別感謝</translation>
    </message>
    <message>
      <source>Specialty</source>
      <translation>專項處理</translation>
    </message>
    <message>
      <source>Specify MDX-Net Model Parameters</source>
      <translation>指定 MDX-Net 模型引數</translation>
    </message>
    <message>
      <source>Specify Parameters</source>
      <translation>指定引數</translation>
    </message>
    <message>
      <source>Specify VR Model Parameters</source>
      <translation>指定 VR 模型引數</translation>
    </message>
    <message>
      <source>Specify the N_FFT size used during model training.</source>
      <translation>指定模型訓練時使用的 N_FFT 大小。</translation>
    </message>
    <message>
      <source>Spectral Inversion</source>
      <translation>頻譜反演</translation>
    </message>
    <message>
      <source>Spectral Matching</source>
      <translation>頻譜匹配</translation>
    </message>
    <message>
      <source>Spectrogram Settings</source>
      <translation>頻譜圖設定</translation>
    </message>
    <message>
      <source>Speed and memory: the graphics card, the performance profile, and what to do when memory runs out.</source>
      <translation>瞭解顯示卡、效能方案及記憶體不足時的處理方法。</translation>
    </message>
    <message>
      <source>Speeds up or slows down Track A until its tempo matches Track B's, without changing its pitch. Check both BPM values first, because one near double or half the other usually means a track was counted wrong.</source>
      <translation>保持音高不變，調整 A 軌速度以匹配 B 軌。</translation>
    </message>
    <message>
      <source>Split Mode</source>
      <translation>分段模式</translation>
    </message>
    <message>
      <source>Split Mode (Demucs)</source>
      <translation>分段模式（Demucs）</translation>
    </message>
    <message>
      <source>Splits the separated vocals into lead vocals and backing vocals with the chosen Vocal Splitter Model, which gives you two more vocal files. It does not run in Ensemble Mode.</source>
      <translation>使用所選人聲拆分模型將人聲拆分為主唱和和聲。</translation>
    </message>
    <message>
      <source>Splitting vocals...</source>
      <translation>正在拆分人聲…</translation>
    </message>
    <message>
      <source>Square</source>
      <translation>方形</translation>
    </message>
    <message>
      <source>Stage {0}</source>
      <translation>階段 {0}</translation>
    </message>
    <message>
      <source>Stage {number} may only use earlier stages.</source>
      <translation>階段 {number} 只能使用之前的階段。</translation>
    </message>
    <message>
      <source>Stage {number} needs at least two inputs.</source>
      <translation>階段 {number} 至少需要兩個輸入。</translation>
    </message>
    <message>
      <source>Stage {number} refers to {ref}, which does not exist.</source>
      <translation>階段 {number} 引用了不存在的 {ref}。</translation>
    </message>
    <message>
      <source>Stage {number} refers to {ref}, which is neither a source nor a stage.</source>
      <translation>階段 {number} 引用的 {ref} 既非來源也非階段。</translation>
    </message>
    <message>
      <source>Stage {number}: unknown algorithm {algorithm}.</source>
      <translation>階段 {number} 使用了未知演算法 {algorithm}。</translation>
    </message>
    <message>
      <source>Stage {number}: {stage}</source>
      <translation>階段 {number}：{stage}</translation>
    </message>
    <message>
      <source>Standard</source>
      <translation>標準</translation>
    </message>
    <message>
      <source>Star the models you use most. They move to the top of the list, and you can show them on their own.</source>
      <translation>點選星標可將常用模型置頂，也可以只顯示收藏。</translation>
    </message>
    <message>
      <source>Start Processing</source>
      <translation>開始處理</translation>
    </message>
    <message>
      <source>Start Processing runs the current workflow (Separation, Ensemble or the chosen Audio Tool) on every song in your input list. While it runs:
- The button reads Please wait.
- The console shows the file and model being worked on, the stems saved and any notes.
- The bar under the console shows how far along the whole job is.
- The button shows the percent too and, once the model has settled into its pace, about how much time is left.
When it's done, the Play button on the same row opens the results. If Notification Chimes is on, a chime plays too.</source>
      <translation>「開始處理」會對輸入列表中的每首歌曲運行當前的工作流程（分離、Ensemble 或所選的音訊工具）。執行時：
- 按鈕會顯示「請稍候」。
- 控制台會顯示正在處理的檔案和模型、已儲存的分軌，還有各種提示。
- 控制台下方的進度條顯示整個任務的進度。
- 按鈕上也會顯示百分比。等模型的處理速度穩定之後，還會顯示大約剩餘多少時間。
完成後，點選同一行的「播放」按鈕即可開啟結果。如果開啟了「提示音」，還會響一聲。</translation>
    </message>
    <message>
      <source>Start from what you want to end up with. The filter button beside the model list can show only the models made for one job, under its Best For heading.
- The vocal of a song: a Vocals model. A Roformer or MDX-Net model is a good first choice.
- A backing track without vocals: an Instrumental model.
- Drums, bass and other parts on their own: a Multi-Stem model, such as Demucs.
- The lead and backing vocals apart: a Karaoke model, or the Vocal Splitter on the Pre-process &amp; Vocal Split page.
- Reverb, echo, noise or crowd sound removed: a Specialty model. It's usually run on a stem you have already separated, such as a vocal.
Tips:
- Sample Mode in Run Options processes a short piece of the song, so you can compare models in seconds before the full run.
- When one model leaves artifacts (unwanted leftover sounds), an Ensemble of two or three models of the same kind usually evens them out.
- The Download Center has more models, sorted into the same categories.</source>
      <translation>先確定目標，再使用模型列表旁的篩選按鈕選擇適合的模型。</translation>
    </message>
    <message>
      <source>Start here: click Add Songs and choose two or more songs or stems.</source>
      <translation>點選「新增歌曲」，選擇至少兩首歌曲或兩條分軌。</translation>
    </message>
    <message>
      <source>Start the range at the playhead (I)</source>
      <translation>將播放位置設為起點（I）</translation>
    </message>
    <message>
      <source>Starting</source>
      <translation>正在啟動</translation>
    </message>
    <message>
      <source>Status</source>
      <translation>狀態</translation>
    </message>
    <message>
      <source>Stem Name</source>
      <translation>分軌名</translation>
    </message>
    <message>
      <source>Stem Only</source>
      <translation>僅此分軌</translation>
    </message>
    <message>
      <source>Stem-aware</source>
      <translation>分軌識別</translation>
    </message>
    <message>
      <source>Stem-aware (Audio to MIDI)</source>
      <translation>分軌識別（音訊轉 MIDI）</translation>
    </message>
    <message>
      <source>Stem-aware Model</source>
      <translation>分軌識別模型</translation>
    </message>
    <message>
      <source>Stem-aware is not available for this run. Transcribing the whole song instead.</source>
      <translation>本次無法使用分軌識別，改為整曲轉譜。</translation>
    </message>
    <message>
      <source>Stem-aware needs a model that makes 4 or more stems, and none is installed, so AutoMashup used Finer instead. Download one in the Download Center.</source>
      <translation>未安裝四分軌或以上模型，自動混搭已改用更精細模式。可前往下載中心下載。</translation>
    </message>
    <message>
      <source>Stem-aware needs a model that makes 4 or more stems, and none is installed. Download one in the Download Center, or choose Faster or Finer in Quality.</source>
      <translation>請在下載中心安裝至少支援四分軌的模型，或將質量設為快速或更精細。</translation>
    </message>
    <message>
      <source>Stem-aware needs a model that makes 4 or more stems, and none is installed. Transcribing the whole song instead.</source>
      <translation>未安裝四分軌或以上模型，改為整曲轉譜。</translation>
    </message>
    <message>
      <source>Stem-aware needs a model that makes 4 or more stems. Download one in the Download Center.</source>
      <translation>分軌識別需要四分軌或以上模型，請在下載中心下載。</translation>
    </message>
    <message>
      <source>Stem-aware separates the song into vocals, bass, drums and the rest before it stretches or shifts it, so each part gets the Rubber Band settings that suit it. This is the model that does the separating. Audio to MIDI uses it too, when its Stem-aware is on.
- Automatic: the default. UVR picks the best installed model that makes 4 or more stems.
- A model you choose: any installed model that makes 4 or more stems.
Please Note: The stems are only used inside the tool. No stem files are saved. A better model gives a cleaner result, and a larger one takes longer.</source>
      <translation>先將歌曲分為人聲、貝斯、鼓和其他聲部，再分別拉伸。</translation>
    </message>
    <message>
      <source>Stem-aware sets this for each stem itself. Choose Faster or Finer in Quality to use this option.</source>
      <translation>分軌識別會為各軌自動設定。請選擇快速或更精細模式以手動調整。</translation>
    </message>
    <message>
      <source>Stems</source>
      <translation>分軌</translation>
    </message>
    <message>
      <source>Steps of {step}: {value} will become {snapped}</source>
      <translation>步長為 {step}，{value} 將變為 {snapped}</translation>
    </message>
    <message>
      <source>Stereo (AudioSR)</source>
      <translation>立體聲（AudioSR）</translation>
    </message>
    <message>
      <source>Stop</source>
      <translation>停止</translation>
    </message>
    <message>
      <source>Stop Button Icon</source>
      <translation>停止按鈕圖示</translation>
    </message>
    <message>
      <source>Stop Download</source>
      <translation>停止下載</translation>
    </message>
    <message>
      <source>Stop Processing</source>
      <translation>停止處理</translation>
    </message>
    <message>
      <source>Stop and go back to the In point</source>
      <translation>停止並返回入點</translation>
    </message>
    <message>
      <source>Stop the current process before closing.</source>
      <translation>關閉前請先停止當前任務。</translation>
    </message>
    <message>
      <source>Stop the download</source>
      <translation>停止下載</translation>
    </message>
    <message>
      <source>Stop the download (it can be resumed later)</source>
      <translation>停止下載（稍後可繼續）</translation>
    </message>
    <message>
      <source>Stop the process first.</source>
      <translation>請先停止處理。</translation>
    </message>
    <message>
      <source>Stopped</source>
      <translation>已停止</translation>
    </message>
    <message>
      <source>Stopped. Nothing was installed. What was downloaded is kept, so the next try goes on from there.</source>
      <translation>已停止，未安裝。已下載的部分會保留，下次可續傳。</translation>
    </message>
    <message>
      <source>Stopped. What was brought over before Stop stays, nothing is left half done.</source>
      <translation>已停止。保留已遷移的完整專案，不留未完成項。</translation>
    </message>
    <message>
      <source>Stopping Process</source>
      <translation>正在停止任務</translation>
    </message>
    <message>
      <source>Stopping...</source>
      <translation>正在停止…</translation>
    </message>
    <message>
      <source>Stops the current run after asking you to confirm. Files that were already saved are kept.</source>
      <translation>確認後停止本次任務，保留已經儲存的檔案。</translation>
    </message>
    <message>
      <source>Storage</source>
      <translation>儲存</translation>
    </message>
    <message>
      <source>Strengths</source>
      <translation>優勢</translation>
    </message>
    <message>
      <source>Strict Mode</source>
      <translation>嚴格模式</translation>
    </message>
    <message>
      <source>Strict Mode saved nothing: the two tracks match poorly or an echo was found, so the result would be misleading. The warnings in the console say why. Turn Strict Mode off to save the files with a warning instead.</source>
      <translation>嚴格模式未儲存結果。兩軌匹配度低或檢測到回聲，結果可能不可靠。</translation>
    </message>
    <message>
      <source>Sub-sample Refinement</source>
      <translation>亞取樣精調</translation>
    </message>
    <message>
      <source>Suggest</source>
      <translation>推薦</translation>
    </message>
    <message>
      <source>Suggested Workflow</source>
      <translation>推薦流程</translation>
    </message>
    <message>
      <source>Suggestions need three or more songs to choose from. Add more songs or stems.</source>
      <translation>至少需要三首歌才能給出推薦，請新增更多歌曲或分軌。</translation>
    </message>
    <message>
      <source>Support UVR</source>
      <translation>支援 UVR</translation>
    </message>
    <message>
      <source>Supported Input Formats</source>
      <translation>支援的輸入格式</translation>
    </message>
    <message>
      <source>Swap Option</source>
      <translation>替換選項</translation>
    </message>
    <message>
      <source>Switch to the dark theme</source>
      <translation>切換至深色主題</translation>
    </message>
    <message>
      <source>Switch to the light theme</source>
      <translation>切換至淺色主題</translation>
    </message>
    <message>
      <source>Switches between the remix and the main track alone, at the same moment of the song.</source>
      <translation>在相同播放位置切換混音與主軌獨聽。</translation>
    </message>
    <message>
      <source>System default</source>
      <translation>系統預設</translation>
    </message>
    <message>
      <source>System: {0}</source>
      <translation>系統：{0}</translation>
    </message>
    <message>
      <source>TARGET AUDIO</source>
      <translation>目標音訊</translation>
    </message>
    <message>
      <source>TIME ADJUSTMENT</source>
      <translation>時間調整</translation>
    </message>
    <message>
      <source>TTA</source>
      <translation>TTA</translation>
    </message>
    <message>
      <source>TTA (Apollo)</source>
      <translation>TTA（Apollo）</translation>
    </message>
    <message>
      <source>TTA (Test Time Augmentation)</source>
      <translation>TTA（測試時增強）</translation>
    </message>
    <message>
      <source>TTA (test time augmentation) runs the model a second time on a slightly changed copy of your audio and averages the two results.
- On: a second pass with left and right swapped. A little cleaner, and twice as long. Only stereo files get the second pass.
- Off: the default. One normal pass.
Note: This is the same TTA setting the separation models use, so changing it here changes it there too.</source>
      <translation>對稍作變化的音訊再次執行模型，再將兩次結果取平均。</translation>
    </message>
    <message>
      <source>TTA (the model's own)</source>
      <translation>TTA（模型內建）</translation>
    </message>
    <message>
      <source>TTA stands for test time augmentation. The model separates the song more than once, each time from a slightly different copy, and the results are averaged so that small mistakes even out.
- The model runs on the song itself, on a copy with the left and right channels swapped, and on a copy with the polarity flipped, meaning the sound wave is turned upside down. Each result is turned back before the averaging.
- VR models do this their own way, with one extra run offset by half a window. Apollo models use the channel swap only.
- When Denoise Output is set to Standard, an original MDX-Net model already runs on the flipped copy, so that run is not repeated.
Off by default. Passes per file, in the Inference Enhancements panel, shows how many runs this adds up to.</source>
      <translation>TTA 即測試時增強。對略有變化的輸入多次分離並取平均。</translation>
    </message>
    <message>
      <source>Take the selected files out of the inputs</source>
      <translation>從輸入列表移除所選檔案</translation>
    </message>
    <message>
      <source>Takes the lead vocal out and keeps the backing vocals with the music.</source>
      <translation>去除主唱，將和聲保留在伴奏中。</translation>
    </message>
    <message>
      <source>Takes the reverb and echo out of the separated vocals with the UVR-DeEcho-DeReverb model, which must be installed. Use it when you want a drier vocal. It does not run in Ensemble Mode.</source>
      <translation>使用 UVR-DeEcho-DeReverb 去除人聲中的混響與回聲，需先安裝模型。</translation>
    </message>
    <message>
      <source>Target</source>
      <translation>目標</translation>
    </message>
    <message>
      <source>Technical Notes</source>
      <translation>技術說明</translation>
    </message>
    <message>
      <source>Tells AudioSR where the real sound in your recording ends. Auto finds it for you. Set a frequency yourself if hiss or noise above the real sound misleads Auto.</source>
      <translation>指定原始錄音的有效高頻上限。可自動檢測或手動設定。</translation>
    </message>
    <message>
      <source>Tells AutoMashup what this song is: a full mix, an instrumental, vocals, drums, bass or something else. Auto knows the stems UVR made. Any other file is treated as a whole song.</source>
      <translation>指定音軌是完整混音、伴奏、人聲、鼓、貝斯還是其他型別。</translation>
    </message>
    <message>
      <source>Tells UniverSR where the real sound in your recording ends. The choices are sample rates, and the real sound ends at half of each, so 8, 12, 16 and 24 kHz mean 4, 6, 8 and 12 kHz. Auto works it out from the file, so you can usually leave it alone.</source>
      <translation>按取樣率指定 UniverSR 所用的輸入頻寬，有效頻率上限約為取樣率的一半。</translation>
    </message>
    <message>
      <source>Temp File Deletion</source>
      <translation>刪除臨時檔案</translation>
    </message>
    <message>
      <source>Tempo detection is often off by a factor of two. A song at 80 BPM can be counted as 160, and the reverse also happens. Only a listener can tell which is right.
- ½ halves the BPM.
- ×2 doubles it.
Note: When Track A would have to be sped up by about half or more, or slowed down by about a third or more, the console warns you first. That usually means one of the two tracks was counted at the wrong tempo.</source>
      <translation>速度檢測有時相差一倍，例如 80 BPM 可能被識別為 160 BPM，反之亦然。</translation>
    </message>
    <message>
      <source>Tempo of a Song</source>
      <translation>歌曲速度</translation>
    </message>
    <message>
      <source>Tempo of {0}</source>
      <translation>{0} 的速度</translation>
    </message>
    <message>
      <source>Tempo written into the file: {bpm} BPM.</source>
      <translation>已將速度 {bpm} BPM 寫入檔案。</translation>
    </message>
    <message>
      <source>Tempo: {tempo}</source>
      <translation>速度：{tempo}</translation>
    </message>
    <message>
      <source>Text Size</source>
      <translation>文字大小</translation>
    </message>
    <message>
      <source>Text Size scales the whole window: text, controls, spacing and icons.
- Compact: nine tenths of the normal size, for a small screen.
- Normal: the size UVR was designed for. The default.
- Larger: about one sixth larger.
- Extra Large: about one third larger.
- Huge: one and a half times the normal size.
Note: The window never grows past the edges of your screen. On a small screen, the banner and the console get shorter first, and the Advanced Controls scroll inside their space.</source>
      <translation>同時縮放文字、控制元件、間距和圖示。緊湊模式為正常大小的 90%。</translation>
    </message>
    <message>
      <source>Text files (*.txt)</source>
      <translation>文本檔案 (*.txt)</translation>
    </message>
    <message>
      <source>Texts that didn't pass the check and stay in English: {0}</source>
      <translation>未通過檢查、保持英文的文本數：{0}</translation>
    </message>
    <message>
      <source>Thank you for the support!</source>
      <translation>感謝支援！</translation>
    </message>
    <message>
      <source>That folder is not a UVR5 folder. Please choose the folder UVR5 is installed in (the one with UVR.exe and the models folder).</source>
      <translation>請選擇包含 UVR.exe 等檔案的 UVR5 安裝目錄。</translation>
    </message>
    <message>
      <source>That is UVR6's own folder. Please choose the folder UVR5 is installed in.</source>
      <translation>這是 UVR6 自己的目錄，請選擇 UVR5 的安裝目錄。</translation>
    </message>
    <message>
      <source>That is already the model's alias.</source>
      <translation>該名稱已經是模型的別名。</translation>
    </message>
    <message>
      <source>That isn't a Hugging Face link. Paste the link of the model's page on huggingface.co.</source>
      <translation>連結無效，請貼上 huggingface.co 的模型頁面連結。</translation>
    </message>
    <message>
      <source>That isn't an audio or video file, so the row was not changed. To add a folder of files, use Batch Pairs.</source>
      <translation>檔案並非音影片，當前行未更改。新增整個資料夾請用批次配對。</translation>
    </message>
    <message>
      <source>That link is a dataset or a Space, not a model page.</source>
      <translation>連結指向資料集或 Space，請提供模型頁面。</translation>
    </message>
    <message>
      <source>That link isn't a model page. Paste the link of the model's page, or of a folder or a file in it.</source>
      <translation>請貼上模型頁面或其中的資料夾、檔案連結。</translation>
    </message>
    <message>
      <source>That name cannot be used. Please choose a name that follows these rules:

1. Use only the letters A to Z, numbers, spaces and dashes.
2. Keep it to 25 characters or fewer.
3. Start and end it with a letter or a number.</source>
      <translation>名稱不可用。請僅使用英文字母、數字、空格和連字元，最多 25 個字元，首尾必須是字母或數字。</translation>
    </message>
    <message>
      <source>That name is already a command in this menu. Please choose another name.</source>
      <translation>名稱與選單命令重複，請另取一個。</translation>
    </message>
    <message>
      <source>That name is reserved.</source>
      <translation>此名稱為保留名稱。</translation>
    </message>
    <message>
      <source>The ... button on the Advanced Controls bar holds it, for example Reset Matchering to Defaults. It resets only the settings of the model type or tool you have chosen.
- UVR asks you to confirm first and lists exactly what will be reset.
- A few settings are shared, like TTA and Shift Averaging. The list tells you when one is shared, because it goes back to its default everywhere it's used.
- The model you picked, your other tools, your input files, your output folder, your saved settings, and your theme, language and text size stay as they are.
- It can't be used while UVR is processing.
Please Note: To put every setting in UVR back to its default, use Reset All Settings to Default on the General page of the Settings Guide.</source>
      <translation>點選高階控制欄的「…」可將當前模組恢復預設，例如重置 Matchering。</translation>
    </message>
    <message>
      <source>The .pth file holds no network weights.</source>
      <translation>.pth 檔案中沒有網路權重。</translation>
    </message>
    <message>
      <source>The Align Outputs menu holds two switches:
- Save Aligned Track: writes Track B after it has been lined up and matched to Track A, named &lt;Track B&gt;_(Aligned). Off by default.
- Create Difference Track: writes what is left when the aligned Track B is subtracted from Track A, named &lt;Track A&gt;_(Inverted). With a song and its instrumental, this is the vocal. On by default.
The same two switches are on the Align Inputs page of the Settings Guide.
Please Note:
- With both switches off there is nothing to write, and the tool tells you.
- Legacy (UVR5) mode always writes the difference track.</source>
      <translation>「儲存對齊軌」將 B 軌匹配至 A 軌後儲存為 &lt;Track B&gt;_(Aligned)，預設關閉。
「建立差值軌」將 A 軌減去對齊後的 B 軌，儲存為 &lt;Track A&gt;_(Inverted)，預設開啟。
兩項都關時不輸出檔案。舊版（UVR5）模式始終輸出差值軌。</translation>
    </message>
    <message>
      <source>The Alignment Report</source>
      <translation>對齊報告</translation>
    </message>
    <message>
      <source>The Apollo chunk size and overlap must be whole numbers.</source>
      <translation>Apollo 的分塊大小和重疊量必須為整數。</translation>
    </message>
    <message>
      <source>The Apollo chunk size must be at least 1 and the overlap at least 0.</source>
      <translation>Apollo 分塊大小至少為 1，重疊量至少為 0。</translation>
    </message>
    <message>
      <source>The AudioSR DDIM steps and seed must be whole numbers and the guidance scale a number.</source>
      <translation>AudioSR 的 DDIM 步數和種子必須為整數，引導強度必須為數字。</translation>
    </message>
    <message>
      <source>The AudioSR DDIM steps must be at least 1, the seed and the guidance scale at least 0.</source>
      <translation>AudioSR 的 DDIM 步數至少為 1，種子和引導強度至少為 0。</translation>
    </message>
    <message>
      <source>The AudioSR model can only work on one channel at a time, so a stereo file has to be split first.
- Each channel: the default. Left and right are processed separately, with the same seed.
- Mid and side: the sound both channels share (mid) and the difference between them (side) are processed, then turned back into left and right. This keeps the balance and the width of the recording when both channels carry mostly the same sound.
Note: A mono file isn't affected by this setting.</source>
      <translation>AudioSR 每次只能處理一個聲道，需要先拆分立體聲。</translation>
    </message>
    <message>
      <source>The AutoMashup window holds the songs of your remix, one row each over its waveform.
- Drop files anywhere on the window, or click Add Songs.
- Each song is analyzed as it arrives. Its row then shows its key and tempo (BPM, beats per minute).
- The button with the X on a row takes that song out of the list. Clear takes them all out. Your files are never changed or deleted.
- UVR remembers the list the next time you open it.</source>
      <translation>自動混搭視窗每行顯示一首歌曲及其波形，可直接拖入檔案。</translation>
    </message>
    <message>
      <source>The CPU</source>
      <translation>處理器（CPU）</translation>
    </message>
    <message>
      <source>The De-mudder runs the model a second time on an altered copy of the song. This setting decides how that copy is made.
- Phase Rotate: the instrumental from the first run is added back to the song with its left and right channels swapped and its phase turned, meaning its sound wave is shifted.
- Phase Remix: the copy is the first run's vocals minus the first run's instrumental.
- Combine Methods: the default. It runs both methods and averages their vocals with the vocals of the first run. This takes one more model run than either method alone.
No method is best for every song, so try them and listen.</source>
      <translation>去渾濁會在修改後的歌曲副本上再次執行模型，此處指定修改方式。</translation>
    </message>
    <message>
      <source>The Demucs folder already holds two models with that signature, so the bag could not be read. Remove one first.</source>
      <translation>Demucs 目錄中有兩個標識相同的模型，無法讀取組合包。請移除其中一個。</translation>
    </message>
    <message>
      <source>The Donate button opens UVR's Buy Me a Coffee page in your browser. UVR is free to use. A donation is optional and helps the work on UVR continue. Nothing in UVR unlocks or changes either way.</source>
      <translation>「捐贈」按鈕會在瀏覽器中開啟 UVR 的 Buy Me a Coffee 頁面。UVR 可以免費使用。捐贈是自願的，能幫助 UVR 的開發繼續下去。無論你是否捐贈，UVR 裡都不會解鎖或改變任何東西。</translation>
    </message>
    <message>
      <source>The Download Stopped</source>
      <translation>下載已停止</translation>
    </message>
    <message>
      <source>The Duality and Stereoize models.</source>
      <translation>Duality 和 Stereoize 模型。</translation>
    </message>
    <message>
      <source>The Ensemble Options menu of the Manual Ensemble tool holds one switch, Ensemble Waveforms.
- On: the Spectrum algorithms work on the raw samples instead. Faster and lighter on memory, but less precise where the files disagree.
- Off: the default. Leave it off unless the normal merge is too slow.
Note: This is the same setting as Ensemble Waveforms on the Ensemble page, so changing it here also changes it for the Ensemble workflow.</source>
      <translation>手動整合的整合選項可切換至波形合併。</translation>
    </message>
    <message>
      <source>The Error Log is always in English, so the developer can read it when you send it.</source>
      <translation>為便於開發者排查，錯誤日誌始終使用英語。</translation>
    </message>
    <message>
      <source>The Finished Results player is a small mixer.
- Volume, Mute and Solo: set how much of each stem you hear. Double click a volume slider to set it back to 100%.
- Pan: moves a stem between left and right. Double click it to center it.
- Reset Mix: puts every stem back to 100% volume and center pan, and turns Mute and Solo off.
- Limiter: turns the mix down only at the moments it would go over its Ceiling, from -20 to 0 dB. Both start from the values on the General page. Changing them here only affects the player.
- CLIP: turns red when what you hear is louder than an audio file can hold, and stays red until the mix changes or you click it.
Export Mix saves the mix exactly as you hear it, with every volume, pan, mute and solo, the master volume and the Limiter.
- Formats: WAV or FLAC, and MP3 when FFmpeg is installed.
- The suggested name is the song's name with (UVR Mix). The mix is never written over a stem or the original file.
- If you pick a file that already exists, UVR asks: Replace, Keep Both or Cancel.
- If the mix would clip (go over the loudest level the file can hold) and the Limiter is off, UVR asks first. Enable Limiter and Export is the safe answer. Export with Headroom is offered for a float WAV or an MP3, which keep the peaks. Export Clipped is offered for a PCM WAV or a FLAC, which cut the peaks off.
- During the export, the Export Mix button becomes Cancel.
- With the Practice bar open and Transpose set, the mix is saved in the new key, and its name says so, such as (UVR Mix +2).
Note: The volumes, pans, mutes and solos of each track are kept until UVR closes. They are not saved in your settings.</source>
      <translation>結果播放器也是小型混音器，可單獨調整分軌音量、靜音和獨奏。</translation>
    </message>
    <message>
      <source>The GPU</source>
      <translation>顯示卡（GPU）</translation>
    </message>
    <message>
      <source>The GPU stopped responding. Defaulting to CPU until UVR is restarted.</source>
      <translation>顯示卡停止響應，重啟 UVR 前將預設使用 CPU。</translation>
    </message>
    <message>
      <source>The Historical Denoiser was trained on classical music from the gramophone era. It works best on transfers of old records, not on modern recordings.
- The track is mixed down to mono and processed at the model's sample rate. The published model works at 22.05 kHz, so its result has no sound above 11 kHz.
- The Denoised file is your cleaned recording, saved at the input's sample rate, with the same sound in every channel.
- The Noise file is everything that was taken out. Listen to it to make sure no music was removed along with the noise.
Choose a denoiser model first. In the Download Center, use the Model Family filter to find it. The model's sample rate is set in its Model Settings.</source>
      <translation>老錄音降噪模型使用留聲機時代的古典音樂訓練，適合修復早期唱片轉錄音訊。</translation>
    </message>
    <message>
      <source>The In point stays before the Out point ({0}).</source>
      <translation>入點必須位於出點（{0}）之前。</translation>
    </message>
    <message>
      <source>The Installed Models page of the Settings Guide lists every model in the models folders. Choose a model to:
- See its file name, its type, its UID and the settings file UVR keeps for it, and copy any of them.
- Set, change or remove its alias, the display name you give it.
- Open the folder it's in.
- Edit its settings.
Manage Models, at the bottom of the model list, opens this page with that model already chosen.
Note: The UID is a fingerprint of the file's contents. It's how UVR recognizes a model no matter what the file is called.</source>
      <translation>在設定指南的已安裝模型頁可檢視各模型目錄中的模型及詳情。</translation>
    </message>
    <message>
      <source>The Limiter keeps every saved file under the Ceiling level, so nothing clips (gets cut off and distorts).
- It turns the volume down only where the sound would go past the Ceiling, and only by as much as needed, on both channels together.
- It never raises the volume. A file that stays under the Ceiling isn't changed.
- It runs after Normalize Output.
- The console tells you when the Limiter changed a file.
Off by default.
Note: With Normalize Output and the Limiter both off, UVR doesn't change the level of what the model made.</source>
      <translation>限制輸出峰值，避免超過上限發生削波失真。</translation>
    </message>
    <message>
      <source>The MDX23C, SCNet and BS-Polarformer models, MVSep, and the training code many of the newer networks follow.</source>
      <translation>MDX23C、SCNet 和 BS-Polarformer 模型、MVSep 及多種新網路採用的訓練程式碼。</translation>
    </message>
    <message>
      <source>The Manual Downloads button is under the table of the Download Center. It lists every model with its links. Use it when the Download Center can't reach the server.
1. Select a model and press Open Link, or press Copy Link and paste the link into a browser.
2. Save the file anywhere you like.
3. On the Installed Models page of the Settings Guide, press Install Model... and choose the file. UVR copies it into the right models folder.
If you would rather copy the file yourself, Open Model Folder opens the models folder.</source>
      <translation>下載中心表格下方的「手動下載」列出各模型及其連結。</translation>
    </message>
    <message>
      <source>The Matchering library is not installed.</source>
      <translation>未安裝 Matchering 庫。</translation>
    </message>
    <message>
      <source>The MedleyVox config describes a network UVR does not run (only conv_tasnet_stft with mixture consistency).</source>
      <translation>不支援此 MedleyVox 配置，僅支援帶混合一致性的 conv_tasnet_stft。</translation>
    </message>
    <message>
      <source>The MuScriptor file does not hold the whole network, so it is not installed.</source>
      <translation>MuScriptor 檔案中的網路不完整，未安裝。</translation>
    </message>
    <message>
      <source>The Out point stays after the In point ({0}).</source>
      <translation>出點必須位於入點（{0}）之後。</translation>
    </message>
    <message>
      <source>The Phase Swapper always takes a tenth of the reference's phase. This value is added on top of that as the frequencies go up, and all of it is added from the High Cutoff on.
- 0.8: the default. The target ends up with nine tenths of the reference's phase.
- 0.9: the highs take the reference's phase completely.
- Above 0.9: it goes past the reference's phase. Many people do this on purpose to remove buzzing from an instrumental. A common setting is 1.4 with a Low Cutoff of 500 and a High Cutoff from 5000 to 9000. Too much can make the sound worse, so listen to the result.
- Lower: a lighter swap.
You can pick a value or type one from 0 to 3. If you are unsure, leave it at 0.8.</source>
      <translation>「相位交換」總會採用參考檔案相位的十分之一。隨著頻率升高，這個值會在此基礎上逐漸加上去，從「高截止頻率」開始就全部加上。
- 0.8：預設值。目標檔案最終會採用參考檔案相位的十分之九。
- 0.9：高頻完全採用參考檔案的相位。
- 高於 0.9：會超過參考檔案的相位。很多人特意這樣做，用來去除伴奏中的滋滋聲。常用的設定是 1.4，「低截止頻率」設為 500，「高截止頻率」設為 5000 到 9000。設得太高可能會讓聲音變差，所以要聽一聽結果。
- 更低：交換得更輕。
你可以選擇一個值，也可以輸入 0 到 3 之間的值。如果拿不準，就保持 0.8。</translation>
    </message>
    <message>
      <source>The Play button beside Start Processing opens the stems (the separated parts, such as vocals and instrumental) from your last run in a player. Each stem has its own waveform, with mute, solo, pan and volume.</source>
      <translation>點選「開始處理」旁的播放按鈕可開啟分離出的人聲、伴奏等分軌。</translation>
    </message>
    <message>
      <source>The Pre-process Model choice could not be saved: {error}</source>
      <translation>無法儲存預處理模型選項：{error}</translation>
    </message>
    <message>
      <source>The Pre-process Model does not apply to this kind of model.</source>
      <translation>此類模型不適用預處理模型。</translation>
    </message>
    <message>
      <source>The Pre-process Model is a VR or MDX-Net vocal model that runs before the main model. It helps when traces of the vocals leak into the instrument stems, which is called vocal bleed.
1. The Pre-process Model separates the song into vocals and instrumental.
2. The main model runs on that instrumental, so less of the vocals gets into its instrument stems.
It works with these models:
- Multi-stem models with a Vocals stem, meaning models that make three or more stems, one of them Vocals: Demucs, MDX23C, BS-Roformer, Mel-Band Roformer, SCNet and Bandit. The Vocals stem still comes from the original song.
- Multi-stem models without a Vocals stem, such as a drum splitter. Every stem comes from the instrumental.
- Instrument models, meaning models made for one instrument, such as a guitar, bass, drums or piano model, in MDX-Net, Roformer, MDX23C or VR Architecture. The instrument comes from the instrumental. The other file, for example No Guitar, is the original song with the instrument taken out, so it still has the vocals.
It is skipped for vocal models, karaoke and backing vocal models, and models that remove reverb, echo, noise or crowd. For a multi-stem model it is also skipped when the stem you chose is Vocals or Instrumental. Activate Pre-process Model, on the same page, turns it on.
Each VR and MDX-Net model also has its own choice, Automatic, Always or Never, on the Installed Models page. Automatic follows the rules above. Always and Never change them for that one model.</source>
      <translation>在主模型之前執行 VR 或 MDX-Net 人聲模型，減少殘餘人聲。</translation>
    </message>
    <message>
      <source>The Pre-process Model removes the vocals first, so an instrument model or a multi-stem model works on a cleaner instrumental. This choice belongs to one model and is kept like its alias. You can set it while installing a model, on the Installed Models page of the Settings Guide, or in the Model Settings window.
- Automatic: the default. UVR decides from the model's stems. Instrument models, such as guitar, bass, drums or piano models, and multi-stem models use it. Vocal models never do.
- Always: the model uses it even when UVR does not recognize its stem, for example an instrument with an unusual name. A vocal, karaoke or backing vocal model still never uses it, because it would get a song with the vocals already removed.
- Never: this model never uses it.
Nothing happens unless Activate Pre-process Model is on and a Pre-process Model is chosen, on the Pre-process &amp; Vocal Split page. The Process Log says for each run whether the Pre-process Model was used and why not. Demucs models have no choice: those with three stems or more use it, two stem models never do.</source>
      <translation>先去除人聲，再讓樂器或多分軌模型處理更乾淨的伴奏。</translation>
    </message>
    <message>
      <source>The Process Log</source>
      <translation>處理日誌</translation>
    </message>
    <message>
      <source>The Process Log is always in English, so the developer can read it when you send it.</source>
      <translation>為方便開發者閱讀，處理日誌始終使用英語。</translation>
    </message>
    <message>
      <source>The Process Log page of the Settings Guide records your recent runs.
- For each run it shows when it started, the input, the model, the device, the values of the performance profile, how long every step took, anything UVR changed by itself to keep the run going, and how the run ended.
- Copy Log puts the log on the clipboard. Save Log... writes it to a text file. Clear Log empties it.
- The log is kept while UVR is open and emptied when UVR closes. Only the most recent runs are kept.
- The log is always in English, whatever language UVR shows, so the developer can read it when you send it. The details Verbose Mode shows in the console are in English too.
When a run was slow or failed, attach the Process Log to your bug report together with the Error Log. To see the same details in the main console during a run, turn on Verbose Mode on the General page.</source>
      <translation>設定指南的處理日誌記錄近期任務的開始時間、耗時及結果。</translation>
    </message>
    <message>
      <source>The Rubber Band installed on this computer is too old for this option.</source>
      <translation>本機 Rubber Band 版本過舊，不支援此選項。</translation>
    </message>
    <message>
      <source>The Scale, beside each secondary model, is the main model's share of the blend, from 0 to 1. The secondary model makes up the rest.
- 0.9: mostly the main model, with a tenth of the secondary.
- 0.5: an even mix of the two.
- 0.1: mostly the secondary model.
The defaults are 0.9 for Vocals/Instrumental, 0.7 for Other, and 0.5 for Bass and for Drums.</source>
      <translation>輔助模型旁的比例表示主模型在混合結果中的佔比，範圍 0 至 1。其餘為輔助模型。</translation>
    </message>
    <message>
      <source>The Spectrum algorithms compare sound in short overlapping slices called frames. Hop Size is the step from one frame to the next, as a fraction of the FFT Size.
- FFT / 2: the default, and the value UVR5 used. Leave it here if unsure.
- FFT / 4 and FFT / 8: the frames overlap more, which takes longer. Worth a try when a merge sounds smeared on fast material.
Note: The Waveform algorithms don't use it, and it's disabled while Ensemble Waveforms is on.</source>
      <translation>頻譜演算法按短小且互相重疊的幀進行比較。步長指相鄰幀起點之間的距離。</translation>
    </message>
    <message>
      <source>The Spectrum algorithms compare the models' versions in short slices of sound called frames. FFT Size is the length of one frame in samples, from 256 to 16384.
- Larger: tells close pitches apart better, but follows quick changes in timing less closely.
- Smaller: the opposite, sharper timing and coarser pitch.
- 2048: the default, and the value UVR5 used. Leave it here if unsure.
It rarely changes the result audibly. You can also find it in the Advanced Controls of the Ensemble workflow.
Note: The Waveform algorithms don't use it, and it's disabled while Ensemble Waveforms is on.</source>
      <translation>頻譜演算法按幀比較各模型的結果。FFT 大小決定分析視窗的長度。</translation>
    </message>
    <message>
      <source>The Stop button takes the place of Run Options while a job runs.
- Circle: a small square inside a circle. This is the default.
- Square: a plain square, like the Stop button on a music player.
Only the icon changes. The button works the same way with both.</source>
      <translation>任務執行時，「停止」按鈕會出現在「執行選項」的位置。
- 圓形：圓圈裡有一個小方塊。這是預設值。
- 方形：單獨一個方塊，就像音樂播放器上的停止按鈕。
改變的只是圖示。無論選哪一個，按鈕的用法都一樣。</translation>
    </message>
    <message>
      <source>The UniverSR ODE method must be euler, midpoint or rk4.</source>
      <translation>UniverSR 的 ODE 方法必須為 euler、midpoint 或 rk4。</translation>
    </message>
    <message>
      <source>The UniverSR ODE steps and seed must be whole numbers and the guidance scale a number.</source>
      <translation>UniverSR 的 ODE 步數和種子須為整數，引導強度須為數字。</translation>
    </message>
    <message>
      <source>The UniverSR ODE steps must be at least 1, the seed and the guidance scale at least 0.</source>
      <translation>UniverSR 的 ODE 步數至少為 1，種子和引導強度至少為 0。</translation>
    </message>
    <message>
      <source>The Update Is Ready</source>
      <translation>更新已就緒</translation>
    </message>
    <message>
      <source>The alias could not be saved: {error}</source>
      <translation>無法儲存別名：{error}</translation>
    </message>
    <message>
      <source>The alias was removed. The model is shown as "{new_display}" again.</source>
      <translation>已移除別名，模型重新顯示為「{new_display}」。</translation>
    </message>
    <message>
      <source>The analysis failed: {0}</source>
      <translation>分析失敗：{0}</translation>
    </message>
    <message>
      <source>The architecture is the kind of neural network a model is built on: VR, MDX-Net, MDX23C, the Roformers, SCNet, Bandit, Demucs or Apollo. Each one separates audio in its own way and comes with its own settings.</source>
      <translation>架構是模型採用的神經網路型別，例如 VR、MDX-Net、MDX23C 或 Roformer。</translation>
    </message>
    <message>
      <source>The bitrate is how much data each second of the MP3 gets. It goes from 32k to 320k, and the default is 320k. A higher bitrate sounds better and takes more space.
Please Note:
- It only applies when the output format is MP3.
- MP3 output needs FFmpeg, a free audio converter. Without it, the file is saved as WAV.
- An MP3 has no bit depth, so the WAV Type setting doesn't apply to it.</source>
      <translation>位元率是 MP3 每秒使用的資料量，範圍 32k 至 320k，預設 320k。</translation>
    </message>
    <message>
      <source>The buttons over the list select one kind of stem in every song at once. There is one for each kind of stem the run made, such as All Vocals or All Drums.
- Click All Vocals to select the vocals of every song. The button lights up. Click it again to take them out.
- With a search typed in, the buttons only select in the songs that are listed.
- Select None clears everything you selected, in every song.
Note: On a run of 20 songs, All Vocals selects 20 stems. That works, but 2 to 8 stems make the best remixes, so search for the songs you want first.</source>
      <translation>使用列表上方的按鈕可一次選擇每首歌中的同類分軌。</translation>
    </message>
    <message>
      <source>The card UVR wrote didn't pass its own check: {reason}. Please tell UVR's developer.</source>
      <translation>生成的模型卡未通過自檢：{reason}。請反饋給 UVR 開發者。</translation>
    </message>
    <message>
      <source>The card {name} you asked to add to can't be read: {reason}</source>
      <translation>無法讀取待追加的模型卡 {name}：{reason}</translation>
    </message>
    <message>
      <source>The checkpoint carries MDX-Net's own parameters.</source>
      <translation>檢查點包含 MDX-Net 自帶引數。</translation>
    </message>
    <message>
      <source>The checkpoint does not match the chosen config, so UVR could not build the network from it.</source>
      <translation>檢查點與所選配置不匹配，無法構建網路。</translation>
    </message>
    <message>
      <source>The checkpoint holds nothing UVR recognizes as a model.</source>
      <translation>檢查點中未找到可識別的模型。</translation>
    </message>
    <message>
      <source>The checkpoint names code UVR does not know.</source>
      <translation>檢查點引用了未知程式碼。</translation>
    </message>
    <message>
      <source>The checkpoint names its model ({model_name}).</source>
      <translation>檢查點標明瞭模型名稱（{model_name}）。</translation>
    </message>
    <message>
      <source>The checkpoint names its model.</source>
      <translation>檢查點標明瞭模型名稱。</translation>
    </message>
    <message>
      <source>The checkpoint would run code UVR does not know ({names}), so it is not installed.</source>
      <translation>檢查點會執行未知程式碼（{names}），未安裝。</translation>
    </message>
    <message>
      <source>The cleaner the line up, the more of the shared sound cancels out, and the cleaner your difference track will be.
- Standard: the default, and right for most pairs. Finds the overall time difference, corrects clock drift (one track running very slightly faster) and wandering timing, and matches polarity and volume.
- Precise: everything in Standard, plus EQ Matching, the most exact Interpolation and shorter timing blocks. Use it when the two tracks were mastered differently.
- Quick: only the overall time difference, polarity and volume. No drift or local timing correction.
- Legacy (UVR5): the alignment from UVR5, with its own controls.
- Custom: your own values. Changing any value of a preset switches the mode to Custom. Choosing the preset again brings its values back.</source>
      <translation>對齊越準確，共同部分抵消得越徹底，差值軌越乾淨。</translation>
    </message>
    <message>
      <source>The columns of the Download Center's model table. Click any column's header to sort by that column, and click it again to reverse the order.</source>
      <translation>點選下載中心模型表的列標題排序，再次點選反向排序。</translation>
    </message>
    <message>
      <source>The config "{name}" is a {other} config, so it does not fit this {kind} model. Choose the yaml that came with the model, or the right Model Type.</source>
      <translation>配置檔案「{name}」是給 {other} 用的，不適合這個 {kind} 模型。請選擇模型自帶的 yaml 檔案，或者選對模型型別。</translation>
    </message>
    <message>
      <source>The config "{name}" is already in UVR's folder and identical.</source>
      <translation>UVR 目錄中已有相同配置「{name}」。</translation>
    </message>
    <message>
      <source>The config "{name}" is imported into UVR's folder.</source>
      <translation>配置「{name}」已匯入 UVR 目錄。</translation>
    </message>
    <message>
      <source>The config could not be read ({error}).</source>
      <translation>無法讀取配置（{error}）。</translation>
    </message>
    <message>
      <source>The config doesn't fit this model: {reason}</source>
      <translation>配置不適用於此模型：{reason}</translation>
    </message>
    <message>
      <source>The config file was not found.</source>
      <translation>找不到配置檔案。</translation>
    </message>
    <message>
      <source>The config has no audio section.</source>
      <translation>配置缺少 audio 部分。</translation>
    </message>
    <message>
      <source>The config has no model section.</source>
      <translation>配置缺少 model 部分。</translation>
    </message>
    <message>
      <source>The config holds far more values than any model's config.</source>
      <translation>配置中的數值數量異常多。</translation>
    </message>
    <message>
      <source>The config is for a Roformer model, not {kind}.</source>
      <translation>這是 Roformer 的配置，不適用於 {kind}。</translation>
    </message>
    <message>
      <source>The config is for a {other} model, not {kind}.</source>
      <translation>這是 {other} 的配置，不適用於 {kind}。</translation>
    </message>
    <message>
      <source>The config is for another Roformer, not {kind}.</source>
      <translation>這是其他 Roformer 的配置，不適用於 {kind}。</translation>
    </message>
    <message>
      <source>The config is nested deeper than any model's config.</source>
      <translation>配置巢狀層數過多。</translation>
    </message>
    <message>
      <source>The config is not a MedleyVox json (no args.architecture).</source>
      <translation>不是有效的 MedleyVox JSON，缺少 args.architecture。</translation>
    </message>
    <message>
      <source>The config is not a yaml mapping.</source>
      <translation>配置不是 YAML 鍵值對映。</translation>
    </message>
    <message>
      <source>The config is not a {kind} config (no {config_marker}).</source>
      <translation>這不是 {kind} 的配置，缺少 {config_marker}。</translation>
    </message>
    <message>
      <source>The config names no stems (it has no training.instruments).</source>
      <translation>配置未指定分軌，缺少 training.instruments。</translation>
    </message>
    <message>
      <source>The config's model section is not an Apollo one.</source>
      <translation>配置中的 model 部分不符合 Apollo 要求。</translation>
    </message>
    <message>
      <source>The connection to {host} was interrupted while downloading {name} (tried {tries} times): {detail}</source>
      <translation>與 {host} 的連線在下載 {name} 時中斷（已嘗試 {tries} 次）：{detail}</translation>
    </message>
    <message>
      <source>The connection was lost before the download finished. Please check your internet connection and press Try Again. It picks up where it stopped.</source>
      <translation>下載完成前連線斷開了。請檢查你的網路連線，然後點選「重試」。它會從中斷的地方接著下載。</translation>
    </message>
    <message>
      <source>The console fills whatever height the window has left. Make the window taller or shorter to change its size.</source>
      <translation>控制台會佔滿剩餘空間，可調整視窗高度改變其大小。</translation>
    </message>
    <message>
      <source>The console prints this report after each pair of tracks:
- Offset: how far Track B was moved to line up with Track A, in milliseconds and in samples.
- Confidence: how much of Track A the aligned Track B accounts for. Higher means a better match.
- Clock drift: whether one track runs slightly faster than the other, and whether that was corrected.
- Local timing: the largest small timing correction made along the track.
- Polarity, the level change for each channel, and the EQ matching that was applied.
- Cancellation depth in dB: how well the two tracks cancel each other out. Deeper is better.
Warnings name a poor match or a suspected echo.
Please Note:
- When you process only part of a track (a processing range), the report also says where the offset lands in the full files.
- In the Finished Results player, hover over the stem's name to see the report again.</source>
      <translation>每對音軌處理後，控制台會顯示 B 軌偏移、匹配度及校正情況。</translation>
    </message>
    <message>
      <source>The console under Start Processing fills the space the window has left under the controls.
- To make the console smaller, drag the bottom edge of the window up.
- To make it larger, make the window taller.
- The short grip over the console is always there. Drag it up to give the console some of the controls' room, and the controls scroll in the space that's left. Drag it back down to give the room back.
Note: When the controls have no room left to give, dragging the grip doesn't change anything.</source>
      <translation>「開始處理」下方的控制台佔用剩餘空間，調整視窗高度可改變大小。</translation>
    </message>
    <message>
      <source>The console under the buttons reports on the run: the file and the model being worked on, the stems saved, the alignment report, the detected key and tempo, and notes such as a file that clipped (got too loud and was cut off at the top) or was renamed. Messages always appear here, so the window never shifts while a job runs.
- When UVR opens, one line tells you which graphics card it found.
- Right click to copy the selected text, copy everything or clear the console.
- Verbose Mode on the General page of the Settings Guide adds technical details and timings.</source>
      <translation>按鈕下方的控制台會報告本次執行的情況：正在處理的檔案和模型、已儲存的分軌、對齊報告、檢測到的調性和速度，還有各種提示，比如某個檔案削波了（太響而被削掉了頂部）或被重新命名了。訊息總是顯示在這裡，所以任務執行時視窗不會跳動。
- UVR 開啟時，會有一行文字告訴你它找到了哪張顯示卡。
- 右鍵點選可以複製所選文本、全部複製或清空控制台。
- 開啟「設定指南」中「一般」頁面上的「詳細模式」，會額外顯示技術細節和耗時。</translation>
    </message>
    <message>
      <source>The current process keeps the files it started with. The new list is for the next one.</source>
      <translation>當前任務繼續使用啟動時的檔案，新列表下次生效。</translation>
    </message>
    <message>
      <source>The device ran out of memory. The run can go on with {change}, which changes where the song is cut into pieces and so the result, a little. Continue with {change}? (No stops the run. The Conservative Memory profile in Settings &gt; General sets smaller pieces for every run.)</source>
      <translation>裝置記憶體不足。改用 {change} 可繼續，但分段位置和結果可能略有變化。是否使用 {change} 繼續？選擇「否」會停止。可在「設定 &gt; 一般」選擇節省記憶體方案。</translation>
    </message>
    <message>
      <source>The difference track is Track A minus the aligned and matched Track B. Everything the two tracks share cancels out, and what remains is what only Track A has. On by default.
- With a full song as Track A and its instrumental as Track B, the difference is the vocal, plus anything else the instrumental doesn't have.
- The file is named &lt;Track A&gt;_(Inverted), the name UVR has always used for it.</source>
      <translation>差值軌由 A 軌減去已對齊並匹配的 B 軌得到，共同聲音會抵消。預設啟用，檔名為 &lt;Track A&gt;_(Inverted)。</translation>
    </message>
    <message>
      <source>The downloaded file did not match the update, so it was deleted. Please press Try Again.</source>
      <translation>下載的檔案和更新對不上，所以已經刪除。請點選「重試」。</translation>
    </message>
    <message>
      <source>The downloaded model doesn't match its uvr.json ({what}), so it wasn't installed. Tell the model's developer, or use the Manual tab.</source>
      <translation>下載的模型與 uvr.json 不符（{what}），未安裝。請聯絡模型開發者。</translation>
    </message>
    <message>
      <source>The downloaded update changed after it was checked, so it was deleted. Please download it again.</source>
      <translation>下載的更新在校驗後被改動過，所以已經刪除。請重新下載。</translation>
    </message>
    <message>
      <source>The drive UVR is saving to is out of space.

Please do the following:

1. Free up space on that drive, or choose an output folder on another drive.
2. Then try again.</source>
      <translation>儲存目標磁碟已滿。請釋放空間或選擇其他輸出位置。</translation>
    </message>
    <message>
      <source>The drive UVR is saving to is running low on free space. UVR needs at least 3 GB free to work properly.

</source>
      <translation>儲存目標磁碟空間不足，UVR 至少需要 3 GB 可用空間。

</translation>
    </message>
    <message>
      <source>The easiest way to add a model is the Download Center or Install Model. Both put every file in the right place for you. If you prefer to place files by hand, each family has its own folder inside the models folder:
- VR models: VR_Models.
- MDX-Net models and the newer networks (MDX23C, Roformer, SCNet, Bandit): MDX_Net_Models. Their yaml config files go in its model_data/mdx_c_configs folder.
- Demucs models: Demucs_Models, with v3 and v4 models in its v3_v4_repo folder.
- Apollo models: Apollo_Models.
- The other tool models (MedleyVox, UniverSR, Historical Denoiser, AudioSR, MuScriptor): a folder each.
UVR watches these folders and lists new files automatically. Open Model Folder is at the bottom of the model list and on the Settings Guide pages.
Note: To bring your models over from UVR5, use Bring Over from UVR5 on the General page of the Settings Guide. To keep the models folder somewhere else, set the UVR_MODELS_DIR environment variable or start UVR with the --models-dir option.</source>
      <translation>建議使用下載中心或「安裝模型」，它們會自動把檔案放到正確位置。</translation>
    </message>
    <message>
      <source>The engine that stretches and shifts the sound. Rubber Band is the default. Signalsmith is a newer one you can switch to.</source>
      <translation>選擇拉伸與移調引擎，預設 Rubber Band，也可嘗試 Signalsmith。</translation>
    </message>
    <message>
      <source>The ensemble plan needs at least one stage.</source>
      <translation>整合方案至少需要一個階段。</translation>
    </message>
    <message>
      <source>The export folder does not exist. Please choose an output folder.</source>
      <translation>匯出資料夾不存在，請選擇輸出資料夾。</translation>
    </message>
    <message>
      <source>The export folder is not writable.</source>
      <translation>匯出資料夾不可寫。</translation>
    </message>
    <message>
      <source>The file could not be read as a checkpoint ({error}).</source>
      <translation>無法按檢查點讀取檔案（{error}）。</translation>
    </message>
    <message>
      <source>The file could not be read as a safetensors file ({error}).</source>
      <translation>無法按 safetensors 讀取檔案（{error}）。</translation>
    </message>
    <message>
      <source>The file could not be read.</source>
      <translation>無法讀取檔案。</translation>
    </message>
    <message>
      <source>The file does not start with a safetensors header.</source>
      <translation>檔案缺少 safetensors 檔案頭。</translation>
    </message>
    <message>
      <source>The file ends inside a tensor: it is incomplete or damaged.</source>
      <translation>張量資料被截斷，檔案不完整或已損壞。</translation>
    </message>
    <message>
      <source>The file expands to far more than a model file does, so UVR did not open it.</source>
      <translation>解壓後體積異常大，未開啟檔案。</translation>
    </message>
    <message>
      <source>The file is a TorchScript program (code that runs when it is loaded), not a model's weights.</source>
      <translation>檔案是載入時會執行的 TorchScript 程式，並非模型權重。</translation>
    </message>
    <message>
      <source>The file is far larger than a network pack is, so UVR did not open it.</source>
      <translation>檔案超過網路包大小限制，未開啟。</translation>
    </message>
    <message>
      <source>The file is in the tar format of torch before 2017, which is unpacked on the disk to be read. UVR does not read it.</source>
      <translation>這是 2017 年前的 Torch TAR 格式，需解包到磁碟，UVR 不支援。</translation>
    </message>
    <message>
      <source>The file is incomplete or damaged. Download or copy it again.</source>
      <translation>檔案不完整或已損壞，請重新下載或複製。</translation>
    </message>
    <message>
      <source>The file is not a UVR network pack.</source>
      <translation>檔案不是 UVR 網路包。</translation>
    </message>
    <message>
      <source>The file is too short to be a safetensors file.</source>
      <translation>檔案太短，不符合 safetensors 格式。</translation>
    </message>
    <message>
      <source>The file name {name} can't go in a card: {reason}. Rename the file and try again.</source>
      <translation>檔名 {name} 無法用於模型卡：{reason}。請改名後重試。</translation>
    </message>
    <message>
      <source>The file names code that has no place in a model ({names}), so it is not installed.</source>
      <translation>檔案引用了模型不應使用的程式碼（{names}），未安裝。</translation>
    </message>
    <message>
      <source>The file was not found.</source>
      <translation>未找到檔案。</translation>
    </message>
    <message>
      <source>The file {name} on the page doesn't match the page's uvr.json, so nothing was downloaded. The page may be changing right now. Try again later, or tell the model's developer.</source>
      <translation>頁面檔案 {name} 與 uvr.json 不符，未下載。頁面可能正在更新。</translation>
    </message>
    <message>
      <source>The file {name} wasn't found.</source>
      <translation>未找到檔案 {name}。</translation>
    </message>
    <message>
      <source>The files in the network pack are not the ones its description lists, so UVR did not load it.</source>
      <translation>網路包內檔案與清單不符，未載入。</translation>
    </message>
    <message>
      <source>The files of a run, their order, and how to process only part of a track.</source>
      <translation>管理任務檔案、順序和區域性處理範圍。</translation>
    </message>
    <message>
      <source>The files of this run are no longer in the output folder</source>
      <translation>本次任務的檔案已不在輸出資料夾中</translation>
    </message>
    <message>
      <source>The filter button beside Choose Model opens a menu in three parts:
- Architecture (the kind of network a model is): All Architectures, VR, MDX, Demucs, SCNet, Bandit or Roformer.
- Best For (what a model was made to separate): All Purposes, Vocals, Instrumental, Karaoke, Multi-Stem or Specialty.
- Favorites: Show Favorites Only, and a line that adds the chosen model to your favorites or removes it.
The parts work together. Picking Roformer and Instrumental, for example, shows only the Roformer models made for instrumentals.
Please Note:
- The filter button lights up while a filter is on.
- If the filter hides the model you already chose, that model stays chosen.
- A model that hasn't been given a purpose yet only shows under All Purposes.</source>
      <translation>「選擇模型」旁可按架構、用途和收藏狀態篩選。</translation>
    </message>
    <message>
      <source>The fine tuning of each model family, the Inference Enhancements, the secondary models and the vocal splitter. The Advanced Controls of the main window hold the most useful ones. The Settings Guide holds them all.</source>
      <translation>包括各模型系列的微調、推理增強、輔助模型和人聲拆分設定。</translation>
    </message>
    <message>
      <source>The graphics card ran out of memory. Audio to MIDI is using the CPU for this file, which is slower.</source>
      <translation>視訊記憶體不足，此檔案改用 CPU 轉 MIDI，處理速度較慢。</translation>
    </message>
    <message>
      <source>The highest level the result is allowed to reach. The result never peaks above this. -1.0 dB is the default, so the file still doesn't clip after it's turned into an MP3 or uploaded.</source>
      <translation>結果允許達到的最高電平，預設 -1.0 dB。</translation>
    </message>
    <message>
      <source>The hop length must be a whole number between 1 and the window ({0}).</source>
      <translation>幀移必須是 1 到視窗大小（{0}）之間的整數。</translation>
    </message>
    <message>
      <source>The input file's folder is not writable. Saving to your last output folder instead...
</source>
      <translation>輸入資料夾不可寫，改存到上次的輸出資料夾…
</translation>
    </message>
    <message>
      <source>The key AutoMashup uses for this song. Automatic is the key the analysis found. Choose another when you know the song's key better.</source>
      <translation>選擇自動混搭採用的歌曲調性。預設自動識別，也可手動指定。</translation>
    </message>
    <message>
      <source>The key UVR found for the song is marked (detected). UVR listens to the whole song, or to its stems without the drums when the song itself is no longer on your computer.
- If it is not right, pick the right key from the list. Transpose then names the new key from yours.
- Picking a key never changes the sound. Only Transpose does.
Note: The detection can mix up a key with its relative key (A minor and C major share the same notes), and a song that changes key has more than one.</source>
      <translation>檢測到的調性會有標記。UVR 會分析整首歌或相關分軌。</translation>
    </message>
    <message>
      <source>The key UVR found for this song. If it is not right, pick the right one here. This only changes the key names you see, not the sound.</source>
      <translation>可手動糾正檢測到的調性名稱，不改變音訊。</translation>
    </message>
    <message>
      <source>The key of the track, either detected or chosen by you. Leave it on Unknown and the run will detect it.</source>
      <translation>選擇檢測或手動指定的調性。設為未知時，執行時會自動檢測。</translation>
    </message>
    <message>
      <source>The key of the track, such as C major or A minor. It has two parts: the tonic (the key note, such as C) and the mode (major or minor). If the detected key is wrong, pick the right one from the list.
- A pitch shift moves the tonic but keeps the mode. Major stays major, and minor stays minor.
- Unknown: with Match Key on, the run detects the key itself, and stops with a message if it can't.
- To leave the key out of the match entirely, turn Match Key off.</source>
      <translation>調性由主音和調式組成，如 C 大調或 A 小調。</translation>
    </message>
    <message>
      <source>The key that signed this network pack was withdrawn, so UVR did not load it.</source>
      <translation>網路包的簽名金鑰已撤銷，未載入。</translation>
    </message>
    <message>
      <source>The kind of model UVR thinks the file is. When the file makes it clear, UVR sets it for you. When it could be more than one kind, you choose.</source>
      <translation>UVR 會嘗試自動判斷模型型別，必要時請手動選擇。</translation>
    </message>
    <message>
      <source>The largest time difference, in seconds, that UVR searches for between the two tracks. Keep it small when the tracks nearly line up already, and raise it when one has a long extra intro.</source>
      <translation>兩軌之間要搜尋的最大時間差，單位為秒。</translation>
    </message>
    <message>
      <source>The last error, what UVR knew and tried, and the settings in use. The same text is in last_error.txt.</source>
      <translation>最近一次錯誤、已嘗試的處理方式和當時的設定，也記錄在 last_error.txt 中。</translation>
    </message>
    <message>
      <source>The last run did not save any files, so there is nothing to play yet.</source>
      <translation>上次執行未儲存檔案，暫無內容可播放。</translation>
    </message>
    <message>
      <source>The length of the piece of sound Rubber Band works on at a time. Standard is the default.</source>
      <translation>Rubber Band 每次處理的片段長度，預設標準。</translation>
    </message>
    <message>
      <source>The length of the short pieces Local Timing Correction measures. Shorter blocks follow faster changes, and longer blocks are steadier and harder to fool. The default is 100 ms.</source>
      <translation>區域性時間校正使用的區塊長度。短區塊能跟隨更快的變化。</translation>
    </message>
    <message>
      <source>The level Normalize Output sets the loudest point of each file to. 0.0 is as loud as a file can be, and -1.0 leaves a little safety room, which is wise for MP3s.</source>
      <translation>歸一化的目標峰值。0.0 為滿刻度，-1.0 可留出餘量。</translation>
    </message>
    <message>
      <source>The level the Limiter keeps every file under, in dB below full scale (the loudest level a file can hold).
- The range is -20.0 to 0.0. The default is 0.0.
- -1.0 is common for files you'll share or convert, because it leaves room for encoders and players.</source>
      <translation>限幅器允許的最大電平，以相對滿刻度的分貝數表示。</translation>
    </message>
    <message>
      <source>The limiter is off, and this format cannot hold anything above full scale (0 dBFS), so exporting the mix as it is would clip those peaks. Enable Limiter and Export keeps the peaks at or below {0:+.1f} dB first.</source>
      <translation>限幅器已關閉，當前格式無法儲存超過 0 dBFS 的訊號，直接匯出可能削波失真。選擇「啟用限幅並匯出」可將峰值限制在 {0:+.1f} dB 以內。</translation>
    </message>
    <message>
      <source>The limiter is off. A 32 or 64 bit float WAV can hold samples above full scale (0 dBFS), so nothing is clipped in the file itself. Players and converters that cannot handle those samples will clip them, though.</source>
      <translation>限幅器已關閉。32 或 64 位浮點 WAV 可保留超過 0 dBFS 的取樣值，但播放時仍可能失真。</translation>
    </message>
    <message>
      <source>The limiter is off. UVR hands the mix to the MP3 encoder without clipping it, as floating point samples. How loud it plays back depends on the player and the output device, and either may clip the parts above full scale (0 dBFS).</source>
      <translation>限幅器已關閉。混音以未削波的浮點取樣交給 MP3 編碼器，播放效果取決於播放器。</translation>
    </message>
    <message>
      <source>The link {link} can't go in a card: {reason}</source>
      <translation>連結 {link} 無法用於模型卡：{reason}</translation>
    </message>
    <message>
      <source>The list of files UVR will process, in the order they will run, with the length of each. Add, remove and reorder files here, and choose which part of each track to process.</source>
      <translation>按處理順序列出檔案和時長，可新增、移除或調整順序。</translation>
    </message>
    <message>
      <source>The list shows every ensemble you saved with Save Ensemble.
- Choose one and click Remove Saved Ensemble. UVR asks you to confirm first.
- Only the saved ensemble is removed. Your models are not touched.</source>
      <translation>列出已儲存的整合方案。選中後可點選「刪除已儲存的整合方案」。</translation>
    </message>
    <message>
      <source>The list shows every installed model that can make the chosen stem pair, with its architecture (the kind of network it is) beside it.
- Click a row to tick or untick it.
- Click the star to make the model a favorite. Clicking the star doesn't tick the row.
- The label above the list shows how many models are ticked.
- Right click the list and choose Model Weights to make a model count more than the others. Each ticked model has a slider from 1 to 10. A model with a weight of 2 counts twice, the same as adding its output two times. The weight shows before the model's name. Double click a slider to put it back to 1.
Note: An ensemble needs at least two models.
Note: Weights only count with the Average algorithms. The others ignore them.</source>
      <translation>列出支援當前分軌組合的已安裝模型及其架構。</translation>
    </message>
    <message>
      <source>The list shows every set you saved with Save Current Settings.
- Choose one and click Delete User Saved Setting. UVR asks you to confirm first.
- Only the saved set is removed. Your current settings stay as they are.</source>
      <translation>列出儲存的預設。選中後點擊「刪除使用者預設」即可刪除。</translation>
    </message>
    <message>
      <source>The loudest the Limiter lets your files get, in dB. 0.0 is the most a file can hold, and -1.0 is the usual safe choice.</source>
      <translation>限幅器允許的最高電平。0.0 dB 為滿刻度，通常選 -1.0 dB。</translation>
    </message>
    <message>
      <source>The loudest the limited mix gets, in dB below full scale</source>
      <translation>限幅後混音的電平上限，以相對滿刻度的分貝數表示</translation>
    </message>
    <message>
      <source>The low cutoff must be at least 0 Hz and the high cutoff above the low one.</source>
      <translation>低頻截止點須至少為 0 Hz，高頻截止點須高於低頻截止點。</translation>
    </message>
    <message>
      <source>The low frequencies taken out of a placed part, so the main track keeps its bass and kick. Automatic is the default: 160 Hz, set by the kind of track.</source>
      <translation>削減新聲部的低頻，為主軌貝斯和底鼓留出空間。</translation>
    </message>
    <message>
      <source>The lowest match score, in percent, that Align Inputs will trust. A result below it is flagged as a poor match, which usually means the two files are not the same recording.</source>
      <translation>對齊結果可信的最低匹配百分比。低於該值會標為匹配度低。</translation>
    </message>
    <message>
      <source>The main track has drums all the way through, so the remix drums stay out everywhere.</source>
      <translation>主軌全程有鼓聲，不混入其他鼓聲。</translation>
    </message>
    <message>
      <source>The main track has no drums of its own, so the remix drums play all the way through.</source>
      <translation>主軌沒有鼓聲，全程混入其他鼓聲。</translation>
    </message>
    <message>
      <source>The main track is silent, so AutoMashup has nothing to remix. Please choose another main track.</source>
      <translation>主軌為靜音，請選擇其他主軌。</translation>
    </message>
    <message>
      <source>The metadata of {source} could not be written to {output} ({tag_problem}); the file is complete without it.
</source>
      <translation>無法將 {source} 的後設資料寫入 {output}（{tag_problem}），音訊檔案仍然完整。
</translation>
    </message>
    <message>
      <source>The model card and the model do not agree, so UVR did not install it.</source>
      <translation>模型卡與模型不符，未安裝。</translation>
    </message>
    <message>
      <source>The model card does not list the files this kind of model needs.</source>
      <translation>模型卡未列出此類模型必需的檔案。</translation>
    </message>
    <message>
      <source>The model card gives a checksum that is not a SHA-256.</source>
      <translation>模型卡提供的校驗值不是 SHA-256。</translation>
    </message>
    <message>
      <source>The model card gives a setting a value no model has.</source>
      <translation>模型卡包含無效的設定值。</translation>
    </message>
    <message>
      <source>The model card holds a link UVR does not accept.</source>
      <translation>模型卡含有不支援的連結。</translation>
    </message>
    <message>
      <source>The model card holds a number UVR does not accept.</source>
      <translation>模型卡含有無效數值。</translation>
    </message>
    <message>
      <source>The model card holds something UVR does not know, so UVR did not use it.</source>
      <translation>模型卡包含未知內容，未使用。</translation>
    </message>
    <message>
      <source>The model card holds text with characters UVR does not accept in a name.</source>
      <translation>模型卡名稱包含不允許的字元。</translation>
    </message>
    <message>
      <source>The model card is far larger than a card is, so UVR did not read it.</source>
      <translation>模型卡過大，未讀取。</translation>
    </message>
    <message>
      <source>The model card is missing something every card needs.</source>
      <translation>模型卡缺少必填項。</translation>
    </message>
    <message>
      <source>The model card is not in the form UVR knows.</source>
      <translation>無法識別模型卡格式。</translation>
    </message>
    <message>
      <source>The model card is not plain text.</source>
      <translation>模型卡不是純文本。</translation>
    </message>
    <message>
      <source>The model card is not written the way UVR expects.</source>
      <translation>模型卡寫法不符合要求。</translation>
    </message>
    <message>
      <source>The model card lists a file far larger than any model UVR runs.</source>
      <translation>模型卡所列檔案過大。</translation>
    </message>
    <message>
      <source>The model card lists a file that is not a model or a config.</source>
      <translation>模型卡列出了模型或配置以外的檔案。</translation>
    </message>
    <message>
      <source>The model card lists a file with a name UVR does not accept.</source>
      <translation>模型卡列出了檔名無效的檔案。</translation>
    </message>
    <message>
      <source>The model card lists more files than a model has.</source>
      <translation>模型卡列出的檔案過多。</translation>
    </message>
    <message>
      <source>The model card names a network pack in a way UVR does not accept.</source>
      <translation>模型卡中的網路包名稱不符合要求。</translation>
    </message>
    <message>
      <source>The model card says the same thing twice in two ways, so UVR did not use it.</source>
      <translation>模型卡存在重複定義，未使用。</translation>
    </message>
    <message>
      <source>The model card's name or author uses a word a community card can't use, such as official or verified.</source>
      <translation>社群模型卡名稱或作者包含 official、verified 等保留字。</translation>
    </message>
    <message>
      <source>The model card's settings are not the ones this kind of model takes.</source>
      <translation>模型卡設定不適用於此類模型。</translation>
    </message>
    <message>
      <source>The model is far larger than any model UVR runs.</source>
      <translation>模型檔案過大。</translation>
    </message>
    <message>
      <source>The model is missing or unavailable.</source>
      <translation>模型缺失或不可用。</translation>
    </message>
    <message>
      <source>The model loaded but UVR does not list it from that folder, so it was not installed.</source>
      <translation>模型可載入，但 UVR 無法從該目錄列出它，未安裝。</translation>
    </message>
    <message>
      <source>The model names "{sig}" ({file}), which is not beside it.</source>
      <translation>模型引用了「{sig}」（{file}），同目錄下未找到。</translation>
    </message>
    <message>
      <source>The model needs its config "{0}", which UVR does not have. Choose the yaml file.</source>
      <translation>缺少模型配置「{0}」，請選擇對應的 YAML 檔案。</translation>
    </message>
    <message>
      <source>The model needs its config "{wanted}", which UVR does not have.</source>
      <translation>缺少模型所需的配置「{wanted}」。</translation>
    </message>
    <message>
      <source>The model needs its yaml config.</source>
      <translation>模型需要配套的 YAML 配置。</translation>
    </message>
    <message>
      <source>The model needs its yaml config. Choose it beside the model, or use the Choose Config button.</source>
      <translation>請選擇模型旁的 YAML，或點選「選擇配置」。</translation>
    </message>
    <message>
      <source>The model or tool you picked and your other tools stay as they are.</source>
      <translation>當前模型或工具及其他工具將保持不變。</translation>
    </message>
    <message>
      <source>The model produced invalid audio for this file, so UVR could not continue.

Please do the following:

1. Try a different Window Size or Segment Size.
2. Turn off GPU Conversion in Run Options and try again.
3. Try a different model.

If this error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log.</source>
      <translation>模型輸出無效。請更改視窗或分段大小、關閉 GPU 加速或更換模型。若仍失敗，請附錯誤日誌反饋。</translation>
    </message>
    <message>
      <source>The model starts from random noise and refines it into sound over this many steps. You can set from 1 to 500.
- 50: the default, and good for most material. Keep it if you are unsure.
- Fewer: faster, but the result is rougher.
- More: slower. Past about 100 steps, you gain very little.</source>
      <translation>從隨機噪聲逐步生成聲音。可設 1 至 500 步，預設 50。減少步數更快但較粗糙，超過約 100 步後提升很小。</translation>
    </message>
    <message>
      <source>The model starts from random noise and shapes it into sound over a number of equal steps. You can set from 1 to 64.
- 4: the default, and the setting the authors use. Keep it if you are unsure.
- Fewer: faster, but the result can sound rough.
- More: slower, with little improvement in the result.
Note: The time also depends on the ODE Method and the Guidance Scale. With guidance on, each step runs the model 2 times with Euler, 4 times with Midpoint and 8 times with RK4.</source>
      <translation>從噪聲分步生成聲音，可設 1 至 64 步，預設 4。開啟引導後，Euler、Midpoint、RK4 每步分別執行模型 2、4、8 次。</translation>
    </message>
    <message>
      <source>The model starts from random noise, so two different seeds give two slightly different results for the same recording. You can set from 0 to 999999. The default is 0.
- Keep the same seed to get exactly the same result again.
- Change it when you want another version to compare.
Please Note: A result only repeats exactly on the same device. Your processor and your graphics card produce different noise from the same seed.</source>
      <translation>模型從隨機噪聲開始，不同種子會產生略有不同的結果。</translation>
    </message>
    <message>
      <source>The model table has six columns. Click a column's header once to sort from A to Z, and again for Z to A. Status sorts the models you can download first, then the installed ones, then the ones that can't be downloaded. An arrow in the header shows which way it is sorted.
- Model: the name of the model. Every model you don't have yet has a tick box in front of it.
- Network: the architecture the model is built on, such as VR, MDX-Net, BS-Roformer or Demucs v4, shown as a gray tag.
- Model Type: what the model produces, such as Vocals, Instrumental or Multi-Stem. It's empty when the catalog doesn't record it.
- Maintainer / Repository: where the model's files are published. Original UVR means UVR's own model repository. An outside repository is shown as a link. Click it, answer Open, and the page opens in your browser. N/A means the catalog doesn't know.
- License: the license the publisher declared, as a tag with its own color for each license. A red N/A means no license is on record. That never means the model is free to use for anything, and it says nothing about how good the model is. Rest the mouse on it to see whether the publisher declared no license or nothing is recorded at all.
- Status: a green Available, Download for a model you ticked, Installed, a red Not available when the catalog has no file to download, or a violet Sign in when the model's makers ask you to sign in on its page before you download it. Click that model to see how to get it.
Please Note:
- Rows with no value in the sorted column always come last, whichever way you sort.
- Choosing an order in Sort By replaces the order you set with a header.
- A model marked Not available can't be ticked.
- A column that's too narrow cuts off its text. Rest the mouse on the cell to read all of it.
- Drag the edge of a column header to make that column wider or narrower. Double click the edge to fit the column to its text. When the columns no longer fit, the table scrolls sideways.</source>
      <translation>模型表格有六列。點選某一列的表頭一次，按 A 到 Z 排序，再點一次就按 Z 到 A 排序。「狀態」列會先排可以下載的模型，然後是已安裝的，最後是無法下載的。表頭裡的箭頭會顯示當前的排序方向。
- 模型：模型的名稱。每個你還沒有的模型前面都有一個核取方塊。
- 網路：模型所基於的架構，比如 VR、MDX-Net、BS-Roformer 或 Demucs v4，以灰色標籤顯示。
- 模型型別：模型輸出什麼，比如「人聲」「伴奏」或「多分軌」。如果目錄裡沒有記錄，這一欄就是空的。
- 維護者 / 倉庫：模型檔案釋出在哪裡。「UVR 官方」表示 UVR 自己的模型倉庫。外部倉庫會顯示為連結。點選它，在提示中選擇「開啟」，頁面就會在你的瀏覽器中開啟。N/A 表示目錄裡沒有這項資訊。
- 許可證：釋出者宣告的許可證，以標籤顯示，每種許可證都有自己的顏色。紅色的 N/A 表示沒有記錄任何許可證。這絕不代表模型可以隨意用於任何用途，也說明不了模型的好壞。把滑鼠停在上面，可以看到是釋出者聲明瞭沒有許可證，還是根本沒有任何記錄。
- 狀態：可能是綠色的「可下載」、你已勾選的模型顯示的「下載」、「已安裝」、目錄裡沒有可下載檔案時顯示的紅色「不可用」，或者模型作者要求你先在模型頁面登入才能下載時顯示的紫色「需登入」。點選那個模型，就能看到怎樣獲取它。
請注意：
- 不管按哪個方向排序，在排序列中沒有值的行總是排在最後。
- 在「排序方式」中選擇一種順序，會替換你用表頭設定的順序。
- 標為「不可用」的模型不能勾選。
- 列太窄時，文字會被截斷。把滑鼠停在單元格上，就能看到完整內容。
- 拖動列標題的邊緣，可以加寬或收窄這一列。雙擊邊緣，列寬會適應文字。當所有列放不下時，表格可以左右滾動。</translation>
    </message>
    <message>
      <source>The model that separates the song for Stem-aware in Time Stretch, Change Pitch, AutoMashup and Audio to MIDI. Automatic picks the best one you have installed.</source>
      <translation>指定時間拉伸、變調、自動混搭和音訊轉 MIDI 使用的分軌識別模型。</translation>
    </message>
    <message>
      <source>The model was added to the uvr.json that was already there.</source>
      <translation>已將模型新增到已有的 uvr.json。</translation>
    </message>
    <message>
      <source>The model works on the song in segments, and the segments overlap so you can't hear where one ends and the next begins. The value is the share of a segment that overlaps the next one.
- Default: a small fixed overlap, and the fastest.
- 0.25 to 0.75: smoother joins. Each step up takes longer.
- 0.99: very slow, with little to gain.
You can also type any value from 0.001 to 0.999.
Note: The newer models (MDX23C, Roformer, SCNet and Bandit) have an Overlap setting of their own.</source>
      <translation>模型分段處理歌曲，相鄰分段重疊以隱藏接縫。</translation>
    </message>
    <message>
      <source>The model's settings were not set, so it was not installed.</source>
      <translation>模型引數未設定，未安裝。</translation>
    </message>
    <message>
      <source>The model's uvr.json and its config name different sample rates, so it wasn't installed.</source>
      <translation>uvr.json 與配置中的取樣率不一致，未安裝。</translation>
    </message>
    <message>
      <source>The models chosen on this page will be cleared.</source>
      <translation>將清除此頁所選模型。</translation>
    </message>
    <message>
      <source>The models that can make the stem pair you chose. Tick two or more to combine them in the ensemble.</source>
      <translation>勾選至少兩個支援目標分軌組合的模型進行整合。</translation>
    </message>
    <message>
      <source>The network is read from the weights, so there is nothing to set here. What gets written to the MIDI file is chosen in the Audio to MIDI tool.</source>
      <translation>網路從權重中讀取，無需在此設定。MIDI 內容由轉譜選項決定。</translation>
    </message>
    <message>
      <source>The network is read from the weights. The DDIM steps, the guidance scale, the seed, the cutoff and the stereo handling are the Upscale Audio tool's own controls.</source>
      <translation>從權重讀取網路。DDIM 步數、引導強度、種子、截止頻率和立體聲處理可另行設定。</translation>
    </message>
    <message>
      <source>The network pack asks for a library UVR does not include, so UVR did not load it.</source>
      <translation>網路包依賴 UVR 未提供的庫，未載入。</translation>
    </message>
    <message>
      <source>The network pack could not be read. Download it again.</source>
      <translation>無法讀取網路包，請重新下載。</translation>
    </message>
    <message>
      <source>The network pack does not provide what its description says, so UVR did not load it.</source>
      <translation>網路包內容與說明不符，未載入。</translation>
    </message>
    <message>
      <source>The network pack holds a file with an unsafe name, so UVR did not load it.</source>
      <translation>網路包包含不安全的檔名，未載入。</translation>
    </message>
    <message>
      <source>The network pack is not signed, so UVR did not load it.</source>
      <translation>網路包未經簽名，未載入。</translation>
    </message>
    <message>
      <source>The network pack needs a newer UVR. Update UVR first.</source>
      <translation>網路包需要更新版本，請先更新 UVR。</translation>
    </message>
    <message>
      <source>The network pack was made for an older UVR and does not run on this one.</source>
      <translation>網路包僅適用於舊版 UVR。</translation>
    </message>
    <message>
      <source>The network pack was verified but its code failed to start, so UVR did not load it.</source>
      <translation>網路包已通過驗證，但程式碼啟動失敗，未載入。</translation>
    </message>
    <message>
      <source>The network pack's code does something a network has no need to do, so UVR did not load it.</source>
      <translation>網路包程式碼包含不必要的操作，未載入。</translation>
    </message>
    <message>
      <source>The network pack's description is not in the form UVR knows, so UVR did not load it.</source>
      <translation>無法識別網路包說明格式，未載入。</translation>
    </message>
    <message>
      <source>The network pack's signature does not match, so UVR did not load it. Download it again.</source>
      <translation>網路包簽名不匹配，未載入。請重新下載。</translation>
    </message>
    <message>
      <source>The newer networks and Apollo can't load without their yaml config file. It normally comes in the same download as the model.
- UVR looks in the model file's own folder first. It uses a yaml with the same name as the model, or the only yaml there that fits the chosen model type.
- When more than one could fit, you choose.
- A config that doesn't match the model type is refused, for example a Mel-Band Roformer config for a BS-Roformer model.
Note: The config is copied into UVR's config folder along with the model. If the model doesn't load with it, the config is removed again.</source>
      <translation>較新的網路和 Apollo 需要配套的 YAML 配置，通常與模型一起提供。</translation>
    </message>
    <message>
      <source>The number comes from multiplying four things:
- The TTA copies: 1 with TTA off, up to 3 with it on.
- The BigShifts passes.
- Left and Right Separately: 2 when it is on, one run for each channel. TTA then skips its copy with the channels swapped.
- What the model type adds on top: the extra TTA run of a VR model, the Demucs Shifts when Shift Averaging is on Standard, and the second run that Denoise Output makes when set to Standard.
For example, TTA with 3 copies and 7 BigShifts passes comes to 21 runs.
Note: The number is an estimate. The console reports how many runs each file actually took.</source>
      <translation>這個數字由以下四項相乘得出：
- TTA 副本數：TTA 關閉時為 1，開啟時最多為 3。
- BigShifts 遍數。
- 左右聲道分開：開啟時為 2，每個聲道執行一次。這時 TTA 會跳過交換聲道的那份副本。
- 模型型別額外增加的部分：VR 模型額外的一次 TTA 執行、「移位平均」設為「標準」時 Demucs 的移位次數，以及「輸出降噪」設為「標準」時多出的第二次執行。
例如，TTA 有 3 份副本、BigShifts 為 7 遍，合計就是 21 次執行。
注意：這個數字只是估計值。控制台會報告每個檔案實際運行了多少次。</translation>
    </message>
    <message>
      <source>The original MDX-Net models come as ONNX files, and UVR can run them in one of two engines.
- Off: the default. The model is converted to PyTorch and runs there, as in UVR5.
- On: the model runs in ONNX Runtime. Whether that is faster depends on your computer.
Please Note: ONNX Runtime is only used when the Segment Size is the model's own, and never on Apple Silicon or DirectML. In every other case the model runs in PyTorch as usual.</source>
      <translation>原版 MDX-Net 是 ONNX 檔案，可選擇 PyTorch 或 ONNX Runtime 執行。</translation>
    </message>
    <message>
      <source>The original could not be removed, so it is still in its folder.</source>
      <translation>無法刪除原檔案，仍保留在原目錄。</translation>
    </message>
    <message>
      <source>The original was moved.</source>
      <translation>原檔案已移動。</translation>
    </message>
    <message>
      <source>The other songs are left out, not removed. Mute, under Fine Tuning, brings one back.</source>
      <translation>其他歌曲只是暫時排除，可在微調中取消靜音以恢復。</translation>
    </message>
    <message>
      <source>The output files for {name} would have a path of about {length} characters, and Windows allows 260. They may fail to save at the end of the run. Choose a shorter output folder or shorten the file name.</source>
      <translation>{name} 的輸出路徑約 {length} 個字元，可能超過 Windows 的 260 字元限制。請縮短檔名或輸出路徑，以免儲存失敗。</translation>
    </message>
    <message>
      <source>The output path you chose is not a folder UVR can use. Please choose another one.</source>
      <translation>所選輸出路徑不可用，請選擇其他資料夾。</translation>
    </message>
    <message>
      <source>The page's uvr.json is larger than a card can be, so UVR didn't read it.</source>
      <translation>頁面的 uvr.json 過大，未讀取。</translation>
    </message>
    <message>
      <source>The pair you choose decides which models are offered in Available Models and which files are saved.
- Vocals/Instrumental, Other/No Other, Drums/No Drums and Bass/No Bass: you get the named stem, and the rest of the song without it.
- 4 Stem Ensemble: uses the four stem models and merges their drums, bass, other and vocals.
- Multi-stem Ensemble: uses any model and merges whatever stems the chosen models have in common.
The model list only shows models that can make the pair you chose.</source>
      <translation>分軌組合決定可用模型和儲存的檔案。</translation>
    </message>
    <message>
      <source>The part of the selected file to process: its waveform with In and Out points</source>
      <translation>通過波形上的入點和出點選擇要處理的片段</translation>
    </message>
    <message>
      <source>The peak level Normalize Output brings every file to, in dBFS. That's decibels below full scale, the loudest level a file can hold, so 0.0 is the maximum and lower numbers are quieter.
- The range is -60.0 to 0.0. The default is 0.0.
- 0.0: as loud as the file can be.
- -1.0: leaves one decibel of room, which helps keep an MP3 from clipping (distorting) when it's played.</source>
      <translation>輸出歸一化的目標峰值，單位為 dBFS（相對滿刻度的分貝數）。</translation>
    </message>
    <message>
      <source>The phantom center and similarity models.</source>
      <translation>幻象中置與相似度模型。</translation>
    </message>
    <message>
      <source>The phase cutoffs must be whole numbers of hertz.</source>
      <translation>相位截止頻率必須為整數赫茲。</translation>
    </message>
    <message>
      <source>The pitch shift must be a number of semitones.</source>
      <translation>移調半音數必須為數字。</translation>
    </message>
    <message>
      <source>The pitch shift must be between {SEMITONE_MIN:g} and {SEMITONE_MAX:g} semitones.</source>
      <translation>移調範圍為 {SEMITONE_MIN:g} 至 {SEMITONE_MAX:g} 個半音。</translation>
    </message>
    <message>
      <source>The player works as a small mixer. Balance, pan, mute and solo the stems, keep the mix from getting too loud with the Limiter, and save what you hear as a new file with Export Mix.</source>
      <translation>播放器可調整各軌音量、聲像、靜音、獨奏和混音電平上限。</translation>
    </message>
    <message>
      <source>The publisher declared no license.</source>
      <translation>釋出者未宣告許可證。</translation>
    </message>
    <message>
      <source>The quality of the pitch and tempo change. Fine sounds cleaner and is the default. Standard is faster.</source>
      <translation>變調和變速質量。預設精細模式聲音更乾淨，標準模式速度更快。</translation>
    </message>
    <message>
      <source>The question mark button, or F1, opens the Help Guide.
- The sidebar lists the sections by task.
- The search box finds every entry whose title, text or keywords contain the words you type.
- Press F1 while a control is selected to open the guide at that control's entry.
- When an entry's setting lives in the Settings Guide, an Open in Settings link takes you to its page.</source>
      <translation>點選問號或按 F1 開啟幫助指南，可按任務瀏覽或搜尋。</translation>
    </message>
    <message>
      <source>The reference file is too short for Matchering to measure. Please choose a longer file and try again.</source>
      <translation>參考檔案太短，無法測量，請選擇更長的檔案。</translation>
    </message>
    <message>
      <source>The remix drums play in {bars} of the main track's {total} bars, where it has no drums of its own.</source>
      <translation>其他鼓聲將在主軌沒有鼓聲的 {bars} 個小節播放，主軌共 {total} 小節。</translation>
    </message>
    <message>
      <source>The remix tracks are too short to fill even one section of the main track. Use longer remix tracks, or a shorter Section Length in the Advanced Controls.</source>
      <translation>混音軌太短，無法填滿主軌的一個段落。請使用更長的音軌或縮短段落。</translation>
    </message>
    <message>
      <source>The safetensors file holds a network UVR does not know.</source>
      <translation>safetensors 檔案包含未知網路。</translation>
    </message>
    <message>
      <source>The safetensors header is cut short: the file is incomplete or damaged.</source>
      <translation>safetensors 檔案頭被截斷，檔案不完整或已損壞。</translation>
    </message>
    <message>
      <source>The safetensors header is not readable.</source>
      <translation>無法讀取 safetensors 檔案頭。</translation>
    </message>
    <message>
      <source>The sample rate a vocal-remover v6 model was trained at, which is how many times per second the audio is measured. 44100 is the default. Only change it if the model's download page names another rate.</source>
      <translation>VR6 模型訓練時使用的取樣率，即每秒取樣次數。</translation>
    </message>
    <message>
      <source>The sample rate must be a whole number of hertz (44100 is the usual value).</source>
      <translation>取樣率必須為整數赫茲，通常為 44100。</translation>
    </message>
    <message>
      <source>The sample rate the denoiser model was trained at, either 22050 or 44100. UVR suggests the right one for your model, and a wrong one ruins the result.</source>
      <translation>降噪模型訓練取樣率為 22050 或 44100，UVR 會推薦合適的值。</translation>
    </message>
    <message>
      <source>The saved settings "{0}" are no longer there. Nothing was changed.</source>
      <translation>預設「{0}」已不存在，未作更改。</translation>
    </message>
    <message>
      <source>The saved settings "{0}" could not be loaded. Its file is damaged or was not written by UVR. Nothing was changed.</source>
      <translation>無法載入預設「{0}」。檔案已損壞或非 UVR 生成，未作更改。</translation>
    </message>
    <message>
      <source>The security certificate of {host} has expired, so UVR did not download from it. This is a problem on that server, not in UVR or on your computer. It works again when the owner of {host} renews the certificate. If the date and time of this computer are wrong, correct them and try again. ({text})</source>
      <translation>{host} 的安全證書已過期，UVR 未下載檔案。請等待 {host} 更新證書。也請確認本機日期和時間正確。（{text}）</translation>
    </message>
    <message>
      <source>The selected Window Size does not work with this model.

Please do the following:

1. Choose a different Window Size. 512 is the default.
2. Then try again.</source>
      <translation>視窗大小與模型不相容，請更換視窗大小後重試。</translation>
    </message>
    <message>
      <source>The selected file is not a valid MDX-Net model. The Error Log has the details.</source>
      <translation>所選檔案不是有效的 MDX-Net 模型，詳情見錯誤日誌。</translation>
    </message>
    <message>
      <source>The selected output folder cannot be used.

Please make sure the folder still exists, then try again.</source>
      <translation>輸出資料夾不可用，請檢查資料夾是否存在後重試。</translation>
    </message>
    <message>
      <source>The selector under the banner switches between three workflows:
- Separation: runs one model on your songs. Every installed model is in the Choose Model list, with its architecture (the kind of network the model is built on) shown beside it.
- Ensemble: runs several models on the same song and merges their results. It takes longer, but it usually sounds cleaner than any single model.
- Audio Tools: everything that isn't a separation, from merging files to restoring and upscaling audio. Pick the tool you want in the Choose Audio Tool list.
Note for UVR5 users: The process methods (VR Architecture, MDX-Net, Demucs) still run underneath. The model you pick decides which one is used, so your presets and saved settings mean what they always did.</source>
      <translation>在橫幅下方切換單模型分離、多模型整合和音訊工具。</translation>
    </message>
    <message>
      <source>The settings UVR has for this MDX-Net model do not match the model.

Please do the following:

1. Choose the model, then choose Edit Model Config at the bottom of the model list.
2. In the Model Settings window, check the N_FFT Scale, Dim_f and Dim_t values. The page you downloaded the model from normally lists them.
3. Then try again.</source>
      <translation>MDX-Net 模型引數不匹配，請在模型列表底部編輯模型配置並核對引數。</translation>
    </message>
    <message>
      <source>The settings UVR has for this model don't match the model file. They say it is an MDX23C model, but its configuration is for a Roformer model.

To fix this, choose Edit Model Config at the bottom of the model list, set Model Type to BS-Roformer or MelBand-Roformer, then try again.</source>
      <translation>模型被標記為 MDX23C，配置卻是 Roformer。請在模型列表底部編輯配置，將型別設為 BS-Roformer 或 MelBand-Roformer。</translation>
    </message>
    <message>
      <source>The settings file a VR model needs in order to run. It describes the frequency bands the model was trained on. Pick the one the model's download page names, because a wrong one gives noise, silence or an error.</source>
      <translation>VR 模型所需的引數檔案，描述其訓練使用的頻帶等資訊。</translation>
    </message>
    <message>
      <source>The size of the slices of sound the Spectrum algorithms compare when merging. Larger tells pitches apart better, smaller follows timing better. 2048 is the usual value, and it rarely makes an audible difference.</source>
      <translation>頻譜演算法合併時的分析視窗大小。視窗越大，越容易區分音高。</translation>
    </message>
    <message>
      <source>The small ... button on the Advanced Controls bar, next to the name of the model type or tool, opens a short menu:
- More Settings: opens the Settings Guide on the page with every setting of the chosen model type or tool, for example More Matchering Settings.
- Reset to Defaults: puts only this part back to its default settings, for example Reset Matchering to Defaults. UVR asks you to confirm first.
You can reach it with the keyboard too. Press Tab until it's highlighted, then Enter or Space opens the menu, and the arrow keys move through it.</source>
      <translation>高階控制欄中模型或工具旁的「…」可開啟更多選項。</translation>
    </message>
    <message>
      <source>The starting number for the random noise AudioSR builds the result from. The same seed, file and settings give the same result every time, so change it when you want a different take.</source>
      <translation>AudioSR 的隨機噪聲初始值。使用相同種子、檔案和設定有助於復現結果。</translation>
    </message>
    <message>
      <source>The starting number for the random noise UniverSR builds the high frequencies from. The same seed, file and settings give the same result every time, so change it when you want a different take.</source>
      <translation>UniverSR 生成高頻的隨機噪聲初始值。固定種子有助於復現結果。</translation>
    </message>
    <message>
      <source>The step between the frames a vocal-remover v6 model looks at, a value the model file does not store. Half the window is the default and is right for most models. Only change it if the model's download page tells you to.</source>
      <translation>VR6 分析相鄰幀的間距。模型檔案未儲存此值。</translation>
    </message>
    <message>
      <source>The suggestions are ready. Click Suggest to see them.</source>
      <translation>推薦已就緒。點選「推薦」檢視。</translation>
    </message>
    <message>
      <source>The tall stack button at the right of the two file rows opens the Batch Dual Processing window. It has two lists, one for each file row of the tool.
- Files pair up by position: the first file in each list runs together, then the second, and so on. A file without a partner in the other list is skipped.
- Use Add Files, or drop files onto a list, to fill it. The arrow buttons move the selected file to the other list.
- Drag a file up or down to change its place, or drag it across to the other list. A line shows where it will land, and its range goes with it. Delete, or Remove on a file's right click menu, takes the file out. Clear All empties both lists, and asks first when more than four files would go.
- When one list is shorter, its missing places read Drop file here. Drop a file there to finish the pair. A pair that is still missing a file is skipped, and the line under the lists says which.
- Range... or a double click opens the selected file's window, where you choose which part of it to process. Each pair keeps its own ranges.
- Confirm Entries queues the pairs. The two file rows then show how many pairs are queued.</source>
      <translation>點選兩行檔案右側的堆疊按鈕開啟批次雙軌處理視窗。</translation>
    </message>
    <message>
      <source>The target and the reference are the same audio, so there is nothing to match. Choose a different reference.</source>
      <translation>目標與參考音訊相同，無需匹配。請選擇其他參考。</translation>
    </message>
    <message>
      <source>The target file is too short for Matchering to measure. Please choose a longer file and try again.</source>
      <translation>目標檔案太短，無法測量。請選擇更長的檔案。</translation>
    </message>
    <message>
      <source>The template is saved:

{0}

Open it in Qt Linguist or a text editor. The note at the top of the file explains how to fill it in.</source>
      <translation>模板已儲存：

{0}

請用 Qt Linguist 或文本編輯器開啟。檔案開頭的說明會告訴你怎麼填寫。</translation>
    </message>
    <message>
      <source>The tempo AutoMashup uses for this song, in BPM (beats per minute). Automatic is the tempo the analysis found. Set your own when you know it better.</source>
      <translation>自動混搭採用的歌曲速度，單位為每分鐘拍數（BPM）。預設使用檢測值。</translation>
    </message>
    <message>
      <source>The tempo of the track in BPM (beats per minute), either detected or typed by you. Leave it on Unknown and the run will detect it.</source>
      <translation>音軌每分鐘拍數（BPM）。可手動輸入，設為未知則在執行時檢測。</translation>
    </message>
    <message>
      <source>The tempo of the track in beats per minute.
- The range is 0 to 400, and decimals are allowed.
- The ½ and ×2 buttons beside it halve or double the value.
- 0 is shown as Unknown. With Match Tempo on, the run detects the tempo itself, and stops with a message if it can't.
- To leave the tempo out of the match entirely, turn Match Tempo off.</source>
      <translation>每分鐘拍數可設為 0 至 400，支援小數。可用 ½ 和 ×2 調整。</translation>
    </message>
    <message>
      <source>The theme can be changed when processing is done.</source>
      <translation>處理完成後可更換主題。</translation>
    </message>
    <message>
      <source>The three methods trade speed for accuracy.
- Euler: the simplest. It takes about half the time of Midpoint.
- Midpoint: the default, and the setting the authors use. Keep it if you are unsure.
- RK4: the most accurate. It takes about twice the time of Midpoint.</source>
      <translation>三種方法在精度和速度間取捨。Euler 最快，Midpoint 耗時約為其兩倍，RK4 計算量更大。</translation>
    </message>
    <message>
      <source>The time stretch rate must be a number.</source>
      <translation>時間拉伸速率必須為數字。</translation>
    </message>
    <message>
      <source>The time stretch rate must be between {RATE_MIN:g} and {RATE_MAX:g}.</source>
      <translation>時間拉伸速率必須介於 {RATE_MIN:g} 和 {RATE_MAX:g} 之間。</translation>
    </message>
    <message>
      <source>The time stretch rate must be greater than 0.</source>
      <translation>時間拉伸速率必須大於 0。</translation>
    </message>
    <message>
      <source>The tools that work on audio without separating a song into stems: merging files, changing speed and pitch, mastering to a reference, repairing phase, splitting voices, restoring, upscaling and denoising recordings, building a mashup, and writing the notes of a song to a MIDI file.</source>
      <translation>無需分軌即可執行合併、變速、變調等操作。</translation>
    </message>
    <message>
      <source>The track ends at {0}.</source>
      <translation>音軌在 {0} 結束。</translation>
    </message>
    <message>
      <source>The track is too short to analyze (less than two seconds).</source>
      <translation>音軌不足兩秒，無法分析。</translation>
    </message>
    <message>
      <source>The tracks match poorly at that offset ({match:.0f}%), skipping the drift and local timing stages</source>
      <translation>該偏移位置匹配度較低（{match:.0f}%），跳過漂移和區域性時間校正</translation>
    </message>
    <message>
      <source>The two files the tool works on. Click a file's path to see its waveform and choose which part of it to process. Batch Pairs lets you queue several pairs for one run.</source>
      <translation>點選兩條音軌中任一檔案路徑，可檢視波形並選擇處理範圍。</translation>
    </message>
    <message>
      <source>The two tempos are too far apart: Track A would play more than 20 times faster or slower. Please check the BPM of both tracks (the half and double buttons can help), then try again.</source>
      <translation>兩軌速度差超過 20 倍，請核對 BPM。</translation>
    </message>
    <message>
      <source>The type decides which folder the model goes to, how it's loaded and which settings UVR asks you for. Several kinds of model use the same file extensions, so UVR looks inside the file to tell them apart.
- An .onnx file is always an MDX-Net model.
- A .pth, .ckpt or .bin file is examined, and the type is set from what it contains.
- BS-Roformer and Mel-Band Roformer files look the same inside, so UVR asks you which one it is. The yaml config file that came with the model tells you the answer.</source>
      <translation>模型型別決定安裝目錄、載入方式和需要填寫的設定。</translation>
    </message>
    <message>
      <source>The update could not be downloaded. Please press Try Again, or open the download page to get it.</source>
      <translation>無法下載更新。請點選「重試」，或開啟下載頁面獲取。</translation>
    </message>
    <message>
      <source>The update could not be found online. Please open the download page to get it.</source>
      <translation>在網上找不到這個更新。請開啟下載頁面獲取。</translation>
    </message>
    <message>
      <source>The update needs administrator rights, and Windows did not give them.</source>
      <translation>安裝更新需要管理員許可權，但 Windows 沒有授予。</translation>
    </message>
    <message>
      <source>The uvr.json file is a small file the model's developer puts next to the model. It tells UVR which files to download and how the model is built. UVR reads only that file, checks every line of it, and shows you the model's name, type, author, license and download size.
- If the page holds several models, choose the one you want.
- If the page has no uvr.json yet, UVR tells you. Download the model in your browser and use the Manual tab.
- If the model needs a network UVR doesn't have yet, UVR tells you that too.</source>
      <translation>uvr.json 由模型開發者放在模型旁，列出安裝所需檔案及設定。</translation>
    </message>
    <message>
      <source>The version without the De-mudder is no longer available</source>
      <translation>未去渾濁的版本已不可用</translation>
    </message>
    <message>
      <source>The waveform under Remix is the whole remix. The shaded parts are where something from another song was added. The same parts are shaded on each song's own waveform, so you can see where they came from.
- Play and Pause: the button, or the Space bar.
- Stop goes back to the start.
- Left and Right move 5 seconds, with Shift 30 seconds.
- The line beside the buttons says which songs you are hearing at that moment.</source>
      <translation>混音下方顯示整曲波形，陰影表示疊加了其他歌曲的片段。</translation>
    </message>
    <message>
      <source>The waves in the banner move in a loop while the window is in front and nothing is running. The motion slows down while a job runs and stops when the computer is busy, so it never slows down the window or your run. Turned off, the banner shows one still picture.</source>
      <translation>視窗位於前臺且沒有執行任務時，橫幅波形會迴圈移動。</translation>
    </message>
    <message>
      <source>The weights do not fit the AudioSR network they describe, so UVR could not build it.</source>
      <translation>權重與 AudioSR 網路不匹配，無法構建。</translation>
    </message>
    <message>
      <source>The weights do not fit the Demucs network UVR built for them (the v2 name decides its shape).</source>
      <translation>權重與 Demucs 網路不匹配，v2 網路結構取決於名稱。</translation>
    </message>
    <message>
      <source>The weights do not fit the MuScriptor network they describe, so UVR could not build it.</source>
      <translation>權重與 MuScriptor 網路不匹配，無法構建。</translation>
    </message>
    <message>
      <source>The weights do not fit the chosen VR model parameters, so UVR could not build the network.</source>
      <translation>權重與 VR 引數不匹配，無法構建網路。</translation>
    </message>
    <message>
      <source>The weights do not fit the denoiser network they describe, so UVR could not build it.</source>
      <translation>權重與降噪網路不匹配，無法構建。</translation>
    </message>
    <message>
      <source>The weights do not fit the network the json describes, so UVR could not build it.</source>
      <translation>權重與 JSON 描述的網路不匹配，無法構建。</translation>
    </message>
    <message>
      <source>The weights do not fit the network the yaml describes, so UVR could not build it.</source>
      <translation>權重與 YAML 描述的網路不匹配，無法構建。</translation>
    </message>
    <message>
      <source>The weights do not match the network UVR built for them.</source>
      <translation>權重與 UVR 構建的網路不匹配。</translation>
    </message>
    <message>
      <source>The weights in this file don't match the DeFormer network it describes, so UVR couldn't load it.</source>
      <translation>此檔案中的權重與其描述的 DeFormer 網路不匹配，因此 UVR 無法載入。</translation>
    </message>
    <message>
      <source>The wrench button, or Ctrl+, (Control and the comma key), opens the Settings Guide. Its pages hold every setting:
- General: the output format and levels, the device and the performance profile, and the look of the window (text size, theme, language).
- VR Architecture, MDX-Net, Roformer &amp; MDX23C and Demucs: the settings of each model family.
- Ensemble, Secondary Models, and Pre-process &amp; Vocal Split.
- Align Inputs: the settings of Align Inputs, Key &amp; Tempo Match and Matchering.
- Time Stretch &amp; Pitch: the settings of Time Stretch and Change Pitch, and how Key &amp; Tempo Match and AutoMashup stretch audio.
- Process Log and Error Log: what your runs did, and the last error.
- Installed Models and Download Center: the models you have, and where to get more.
The Advanced Controls on the main window hold the most useful settings of each workflow, and More Settings in the ... button on their bar opens the page with all of them. Every change applies right away.</source>
      <translation>點選扳手或按 Ctrl+,（逗號鍵）開啟設定指南。</translation>
    </message>
    <message>
      <source>The xlance MSR models.</source>
      <translation>xlance MSR 模型。</translation>
    </message>
    <message>
      <source>The yaml config file is a small text file that describes how an MDX23C, Roformer, SCNet, Bandit or Apollo model is built. UVR finds it next to the model when it can, or asks you to choose it, and copies it in with the model.</source>
      <translation>YAML 配置檔案描述 MDX23C、Roformer、SCNet、Bandit 或 Apollo 模型的結構和引數。</translation>
    </message>
    <message>
      <source>The yaml is not a Demucs bag of models (it names no models).</source>
      <translation>YAML 未指定模型，不是有效的 Demucs 組合包。</translation>
    </message>
    <message>
      <source>The {0} settings are back to their defaults.</source>
      <translation>{0} 設定已恢復預設。</translation>
    </message>
    <message>
      <source>The {0} settings will go back to their defaults:</source>
      <translation>以下 {0} 設定將恢復預設：</translation>
    </message>
    <message>
      <source>The {what} can't go in a card: {reason}</source>
      <translation>{what} 無法用於模型卡：{reason}</translation>
    </message>
    <message>
      <source>The ½ and ×2 buttons halve or double the BPM. Use them when the analysis counted a track at half or double its real tempo, which happens often.</source>
      <translation>½ 和 ×2 按鈕將 BPM 減半或翻倍，可修正速度誤判。</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>主題</translation>
    </message>
    <message>
      <source>Theme switch</source>
      <translation>切換主題</translation>
    </message>
    <message>
      <source>Theme, Font, Text Size and Language can be changed when processing is done.</source>
      <translation>處理結束後可以更改主題、字型、文字大小和語言。</translation>
    </message>
    <message>
      <source>Then paste your page's link into UVR: Install Model, From Hugging Face. Try it once yourself before you share it.</source>
      <translation>在「安裝模型 &gt; 來自 Hugging Face」中貼上頁面連結，分享前先測試一次。</translation>
    </message>
    <message>
      <source>Then press Restart to Update.</source>
      <translation>然後點選「重啟以更新」。</translation>
    </message>
    <message>
      <source>There are fourteen tools, and each one shows its own controls:
- Manual Ensemble: merges files you already have, using an ensemble algorithm.
- Time Stretch: changes the speed without changing the pitch.
- Change Pitch: changes the pitch, with or without changing the speed.
- Align Inputs: lines Track B up in time with Track A, and can save the difference between them.
- Key &amp; Tempo Match: puts Track A in the key and tempo of Track B.
- AutoMashup: remixes one song with parts of other songs, matched to its key and tempo. Its songs go in its own window.
- Matchering: masters a target file so it sounds like a reference file.
- Apollo Restore: repairs audio damaged by lossy compression, such as a low bitrate MP3.
- Phase Swapper: copies the phase (the timing of the sound waves) of a reference file onto a target file.
- Separate Voices (MedleyVox): splits two singing voices out of one recording.
- Upscale Audio (UniverSR): rebuilds the missing high frequencies of a recording that was cut off at the top.
- Denoise Recording (Historical): removes hiss, crackle and rumble from an old recording.
- Upscale Audio (AudioSR): also rebuilds missing high frequencies, with a larger, slower model.
- Audio to MIDI: writes down the notes of a song or a stem as a MIDI file.
Note: Align Inputs, Key &amp; Tempo Match, Matchering and Phase Swapper work on two files. They show two file rows in place of the input list, and the Batch Pairs button lets you queue several pairs.</source>
      <translation>提供 14 種工具，每種都有獨立控制元件。例如手動整合可合併已有檔案。</translation>
    </message>
    <message>
      <source>There are no results to add yet. Run a separation first, then click Add from Results again.</source>
      <translation>暫無可新增的結果。請先分離，再點選「從結果新增」。</translation>
    </message>
    <message>
      <source>There are twenty-two themes to choose from on the General page: eleven dark ones, each with a light theme to match. The sun and moon switch on the banner flips between a theme and its match, for example from UVR Violet to UVR Lavender and back.
- UVR Dark: the default.
- UVR Ultra Dark: UVR Dark on a true black page, for OLED screens and dark rooms.
- UVR Obsidian: a cool blue black with a clear cyan teal, the look of the UVR website.
- UVR Classic: UVR5's grays, fonts and capital headings.
- UVR Midnight: a deep cool navy.
- UVR Graphite: neutral grays.
- UVR Teal: the green teal of the logo's wave.
- UVR Violet: lavender and violet over a deep plum.
- UVR Amber: warm amber and gold over a deep brown black.
- UVR Cobalt: bright cobalt blue over a deep blue black.
- UVR Emerald: emerald green over a deep green black.
- UVR Light: neutral off-white with a teal accent. It matches UVR Dark.
- UVR Ultra Light: the brightest theme, near white with a teal accent. It matches UVR Ultra Dark.
- UVR Obsidian Light: cool blue white with cyan teal accents. It matches UVR Obsidian.
- UVR Classic Light: UVR5's plain grays in light, with UVR Classic's fonts and capital headings.
- UVR Pearl: cool pearl gray with slate blue accents. It matches UVR Midnight.
- UVR Silver: cool silver gray with steel teal accents. It matches UVR Graphite.
- UVR Seafoam: pale sea green with green teal accents. It matches UVR Teal.
- UVR Lavender: soft lavender off-white with muted violet accents. It matches UVR Violet.
- UVR Amber Light: warm cream with deep honey accents. It matches UVR Amber.
- UVR Cobalt Light: cool gray white with deep cobalt accents. It matches UVR Cobalt.
- UVR Emerald Light: pale green white with deep emerald accents. It matches UVR Emerald.
The light themes have a light banner of their own. A new theme shows at once in every open window, with no restart.</source>
      <translation>「一般」頁面上有二十二個主題可選：十一個深色主題，每個都有配套的淺色主題。橫幅上的太陽和月亮開關可以在一個主題和它的配套主題之間切換，例如從 UVR Violet 切換到 UVR Lavender，再切換回來。
- UVR Dark：預設主題。
- UVR Ultra Dark：純黑背景的 UVR Dark，適合 OLED 螢幕和昏暗的房間。
- UVR Obsidian：冷調的藍黑色配清亮的青藍色，和 UVR 網站的風格一致。
- UVR Classic：UVR5 的灰色調、字型和大寫標題。
- UVR Midnight：深沉的冷調藏青色。
- UVR Graphite：中性灰色。
- UVR Teal：標誌中波浪的那種青綠色。
- UVR Violet：深梅紫色底上的薰衣草色和紫羅蘭色。
- UVR Amber：深棕黑色底上的暖琥珀色和金色。
- UVR Cobalt：深藍黑色底上的明亮鈷藍色。
- UVR Emerald：深綠黑色底上的祖母綠色。
- UVR Light：中性的米白色，配青綠色點綴。與 UVR Dark 配套。
- UVR Ultra Light：最亮的主題，接近純白，配青綠色點綴。與 UVR Ultra Dark 配套。
- UVR Obsidian Light：冷調的藍白色，配青藍色點綴。與 UVR Obsidian 配套。
- UVR Classic Light：淺色版的 UVR5 素雅灰色調，搭配 UVR Classic 的字型和大寫標題。
- UVR Pearl：冷調的珍珠灰，配石板藍點綴。與 UVR Midnight 配套。
- UVR Silver：冷調的銀灰色，配鋼青色點綴。與 UVR Graphite 配套。
- UVR Seafoam：淺海綠色，配青綠色點綴。與 UVR Teal 配套。
- UVR Lavender：柔和的薰衣草米白色，配低調的紫羅蘭色點綴。與 UVR Violet 配套。
- UVR Amber Light：溫暖的奶油色，配深蜂蜜色點綴。與 UVR Amber 配套。
- UVR Cobalt Light：冷調的灰白色，配深鈷藍色點綴。與 UVR Cobalt 配套。
- UVR Emerald Light：淡綠白色，配深祖母綠色點綴。與 UVR Emerald 配套。
淺色主題有自己的淺色橫幅。新主題會立即應用到所有開啟的視窗，無需重啟。</translation>
    </message>
    <message>
      <source>There is not enough free space on the drive UVR is saving to. UVR needs at least 3 GB free to continue.

Please free up some space, or choose an output folder on another drive, then try again.

</source>
      <translation>儲存磁碟空間不足。請至少騰出 3 GB 可用空間再繼續。

</translation>
    </message>
    <message>
      <source>There is not enough free space on the drive for the update ({size} MB). Please free up some space and press Try Again.</source>
      <translation>磁碟空間不足，放不下更新（{size} MB）。請騰出一些空間，然後點選「重試」。</translation>
    </message>
    <message>
      <source>These are all parts of one song, so there is nothing to suggest. Add songs or stems of other songs.</source>
      <translation>這些片段來自同一首歌，無法推薦。請新增其他歌曲或分軌。</translation>
    </message>
    <message>
      <source>These are the same algorithms as the Ensemble workflow, applied to files you choose. Each comes in a Spectrum form, which compares frequency content, and a Waveform form, which compares the raw samples.
- Maximum: keeps the loudest version of each part. Fuller, but with more bleed, which is leftover sound from other parts of the song.
- Minimum: keeps the quietest version. Cleaner, but it can sound thin. Minimum Spectrum is the default.
- Median: keeps the middle value. With only two files it gives the same result as Average, so use it with three or more.
- Average: an equal blend of all the files.
- Combine Inputs: adds the files together. Use it to put separated stems back into one mix.</source>
      <translation>使用與整合流程相同的演算法合併所選檔案，可按頻譜或波形計算。</translation>
    </message>
    <message>
      <source>These files couldn't be deleted, so they're still in your models folder. You can delete them by hand:</source>
      <translation>這些檔案無法刪除，所以仍在你的模型資料夾中。你可以手動刪除它們：</translation>
    </message>
    <message>
      <source>These files couldn't be moved to the {0}, so they're still in your models folder. You can delete them by hand:</source>
      <translation>這些檔案無法移到{0}，所以仍在你的模型資料夾中。你可以手動刪除它們：</translation>
    </message>
    <message>
      <source>These files couldn't go to the {0}, and they were deleted for good:</source>
      <translation>這些檔案無法放進{0}，已被永久刪除：</translation>
    </message>
    <message>
      <source>These models are on a drive with no {0}, like a USB stick or a network drive:</source>
      <translation>這些模型位於沒有{0}的磁碟上，比如 U 盤或網路驅動器：</translation>
    </message>
    <message>
      <source>These models couldn't be deleted, so they're still installed:</source>
      <translation>這些模型無法刪除，所以仍然處於安裝狀態：</translation>
    </message>
    <message>
      <source>These models couldn't be moved to the {0}, so they're still installed:</source>
      <translation>這些模型無法移到{0}，所以仍然處於安裝狀態：</translation>
    </message>
    <message>
      <source>These settings are already at their defaults. Nothing was changed.</source>
      <translation>這些設定已是預設值，未作更改。</translation>
    </message>
    <message>
      <source>These settings are for BS-Roformer, Mel-Band Roformer, MDX23C, SCNet and Bandit models. MDX-Net models have their own page, MDX-Net.</source>
      <translation>適用於 BS-Roformer、Mel-Band Roformer、MDX23C、SCNet 和 Bandit。MDX-Net 單獨設定。</translation>
    </message>
    <message>
      <source>These settings are for MDX-Net models, such as UVR-MDX-NET Inst HQ 5. BS-Roformer, Mel-Band Roformer, MDX23C, SCNet and Bandit models have their own page, Roformer &amp; MDX23C.</source>
      <translation>適用於 UVR-MDX-NET Inst HQ 5 等 MDX-Net 模型。其他架構請使用對應設定頁。</translation>
    </message>
    <message>
      <source>These settings are shared by MDX-Net and Roformer &amp; MDX23C models. Changing one here changes it on both pages.</source>
      <translation>MDX-Net 與 Roformer 和 MDX23C 共用這些設定，修改會同步生效。</translation>
    </message>
    <message>
      <source>These settings are shared with other model types. They will go back to their defaults everywhere they are used:</source>
      <translation>這些設定與其他模型型別共享，重置將對所有使用位置生效。</translation>
    </message>
    <message>
      <source>These settings go back to their defaults:</source>
      <translation>以下設定將恢復預設：</translation>
    </message>
    <message>
      <source>These settings on the {0} page of the Settings Guide will go back to their defaults:</source>
      <translation>設定指南中「{0}」頁的以下設定將恢復預設：</translation>
    </message>
    <message>
      <source>These songs do not fit each other closely, so AutoMashup placed the parts that fit best. Songs in a closer key and tempo sound better.</source>
      <translation>歌曲之間匹配度不高，已選取相對合適的片段。建議嘗試更接近的曲目。</translation>
    </message>
    <message>
      <source>They are all from one song. Add another song, then click Create Remix.</source>
      <translation>全部來自同一首歌。請新增另一首歌，再點選「建立混音」。</translation>
    </message>
    <message>
      <source>They go to the {0}, so you can bring them back from there.</source>
      <translation>它們會移到{0}，你可以從那裡把它們找回來。</translation>
    </message>
    <message>
      <source>They may be open in another program, or their folder may be read only.</source>
      <translation>它們可能正在另一個程式中開啟，或者它們所在的資料夾是隻讀的。</translation>
    </message>
    <message>
      <source>They may be open in another program, their folder may be read only, or their drive may have no {0}, like a USB stick or a network drive.</source>
      <translation>它們可能正在另一個程式中開啟，它們所在的資料夾可能是隻讀的，或者它們所在的磁碟可能沒有{0}，比如 U 盤或網路驅動器。</translation>
    </message>
    <message>
      <source>This DeFormer model came without its settings, and UVR couldn't work them out. Put the model's yaml file next to it and try again.</source>
      <translation>此 DeFormer 模型沒有附帶設定，UVR 也無法推斷出來。請將模型的 yaml 檔案放在它旁邊，然後重試。</translation>
    </message>
    <message>
      <source>This Mac ran out of graphics memory while running this model.

Please do the following:

1. Close any other programs you are not using.
2. Choose Conservative Memory under Performance Profile, on the General page of the Settings Guide.
3. Then try again.

If it still runs out of memory, choose Custom under Performance Profile and lower the Segment Size (MDX-Net, Roformer and MDX23C), the Segment (Demucs) or the Window Size (VR). For Roformer and MDX23C models, turn off Segment Default on the Roformer &amp; MDX23C page first.

If the error persists, turn off GPU Conversion in Run Options and run it on the CPU, which is slower.</source>
      <translation>此 Mac 執行模型時視訊記憶體不足。請關閉其他佔用視訊記憶體的應用或減小分段。</translation>
    </message>
    <message>
      <source>This Rubber Band has no Fine (R3) engine (it needs version 3.0 or newer): rendering with the Standard engine.</source>
      <translation>Rubber Band 缺少精細（R3）引擎，已改用標準引擎。R3 需要 3.0 或更高版本。</translation>
    </message>
    <message>
      <source>This UVR has no signing key for network packs yet, so no pack can be loaded.</source>
      <translation>此版 UVR 尚無網路包簽名金鑰，無法載入網路包。</translation>
    </message>
    <message>
      <source>This audio file is too large for UVR to load in its current form.

Please convert it to another format, then try again.</source>
      <translation>音訊檔案過大，無法直接載入，請轉換格式後重試。</translation>
    </message>
    <message>
      <source>This copy of UVR is not an installed one.</source>
      <translation>這份 UVR 不是通過安裝程式安裝的。</translation>
    </message>
    <message>
      <source>This file can't be installed yet. UVR needs at least half of its {total} texts, and only {good} of them are translated and passed the check. Translated, but didn't pass: {failed}</source>
      <translation>這個檔案還不能安裝。UVR 共有 {total} 條文本，至少需要一半，而只有 {good} 條已翻譯並通過檢查。已翻譯但未通過：{failed}</translation>
    </message>
    <message>
      <source>This file doesn't say which language it's for. Its maker has to set that at the top of the file, for example language="de" for German.</source>
      <translation>這個檔案沒有說明它是哪種語言。製作者需要在檔案開頭設定，例如德語是 language="de"。</translation>
    </message>
    <message>
      <source>This file has more than two audio channels. UVR works with mono and stereo audio only.

Please do the following:

1. Convert the file to stereo.
2. Then try again.</source>
      <translation>檔案超過兩個聲道。UVR 僅支援單聲道或立體聲，請先轉換。</translation>
    </message>
    <message>
      <source>This file is shorter than 0.4 seconds, too short to measure its loudness, so it is separated at its own level.</source>
      <translation>檔案不足 0.4 秒，無法測量響度，將按原電平分離。</translation>
    </message>
    <message>
      <source>This file is silent, so both voices are written as silence.</source>
      <translation>檔案為靜音，兩路人聲均輸出靜音。</translation>
    </message>
    <message>
      <source>This guide explains every control and task, and has a search box. Press F1 on any control to open the guide at its explanation.</source>
      <translation>指南可搜尋各控制元件和任務。選中控制元件按 F1 可開啟對應幫助。</translation>
    </message>
    <message>
      <source>This is a suggestion. The model runs without it.</source>
      <translation>此項為建議，未設定也能執行模型。</translation>
    </message>
    <message>
      <source>This is for the Finished Results player, the AutoMashup window and the input player.
- Off (the default): while you drag, the playhead follows your mouse and the sound pauses. It plays again from the spot where you let go.
- On: the sound follows your mouse as you drag, in short steps.</source>
      <translation>適用於結果播放器、自動混搭視窗和輸入播放器，預設關閉。</translation>
    </message>
    <message>
      <source>This is how far Local Timing Correction searches for each block. You can set from 1 to 100 ms. The default is 15.
- It only applies when Local Timing Correction is set to Manual Range. Automatic always uses 15 ms.
- A range larger than the real wander makes false matches more likely on repetitive music, so keep it no bigger than you need.</source>
      <translation>區域性時間校正每塊的搜尋範圍為 1 至 100 毫秒。</translation>
    </message>
    <message>
      <source>This is how far, in seconds, the search looks in either direction. You can set from 0.1 to 600. The default is 30.
- A larger value doesn't make the search take longer.
- It does make false matches more likely on repetitive music, so if you know roughly how far apart the tracks are, keep it close to that.</source>
      <translation>前後兩個方向各自的搜尋範圍，介於 0.1 和 600 秒之間。</translation>
    </message>
    <message>
      <source>This is the same setting as the Advanced Controls bar on the main window. When it's open, the most useful settings of the chosen model or tool sit right under the main controls.
Note: On a small screen, the Advanced Controls scroll inside their space instead of making the window bigger.</source>
      <translation>與主視窗高階控制欄同步，展開可檢視常用設定。</translation>
    </message>
    <message>
      <source>This is the threshold Post-Process uses, from 0.0 to 0.99. The default is 0.2.
- Lower, such as 0.1: more passages count as free of vocals, so more is cleaned.
- Higher, such as 0.3: fewer passages count, so the result stays closer to what the model made.
It only matters when Post-Process is on.</source>
      <translation>後處理閾值為 0.0 至 0.99，預設 0.2。降低會清理更多片段。</translation>
    </message>
    <message>
      <source>This is where the phase swap is at full strength, measured in Hz.
- It can be set from 0 to 24000. The default is 5000.
- Above it, the target takes most of the reference's phase.
- Between the Low Cutoff and this value, the two phases are blended gradually.
Please Note: It must be higher than the Low Cutoff, or the Phase Swapper won't run. If you are unsure, leave it at 5000.</source>
      <translation>相位替換達到最大強度的頻率，範圍 0 至 24000 Hz。</translation>
    </message>
    <message>
      <source>This is where the phase swap starts to fade in, measured in Hz.
- It can be set from 0 to 24000. The default is 500.
- Below it, the target keeps most of its own phase.
- Between this value and the High Cutoff, the reference's phase is blended in a little more with every step up in frequency.
If you are unsure, leave it at 500.</source>
      <translation>相位替換開始漸入的頻率，範圍 0 至 24000 Hz。</translation>
    </message>
    <message>
      <source>This kind of model comes with a yaml config. Choose it so UVR can build the network.</source>
      <translation>此類模型附有 YAML 配置，請選擇該檔案以構建網路。</translation>
    </message>
    <message>
      <source>This kind of model has no config.</source>
      <translation>此類模型沒有配置檔案。</translation>
    </message>
    <message>
      <source>This kind of model installs from the Manual tab.</source>
      <translation>請從「手動」選項卡安裝此類模型。</translation>
    </message>
    <message>
      <source>This leaves a little headroom under full scale, the loudest level a digital file can hold.
- -1.0 dB: the default. Most results end up as an MP3 or AAC, or on a streaming site, and that conversion can push the peaks up a little. One dB of room keeps them from clipping, and it costs about 1 dB of loudness.
- -0.5, -0.3 and -0.1 dB: less headroom and a little louder. Fine for a WAV or FLAC that stays as it is.
- Standard: just under full scale, what earlier versions of UVR did.
- It only lowers the peak when the reference itself peaks higher than the ceiling. With a quieter reference, the result peaks where the reference does.
Please Note: This is a sample peak ceiling, not a true peak ceiling. Peaks between the samples, and a later MP3 or AAC encode, can still go slightly above it.
Note: It's grayed out when Use Limiter and Normalize Result are both off, because then nothing holds the peaks down.</source>
      <translation>在滿刻度以下預留少量電平餘量，常用值為 -1.0 dB。</translation>
    </message>
    <message>
      <source>This mix exceeds 0 dBFS by {0:+.1f} dB.</source>
      <translation>混音超過 0 dBFS {0:+.1f} dB。</translation>
    </message>
    <message>
      <source>This mix went over full scale: peak {0:+.1f} dB. It will distort unless you turn it down or turn the limiter on. Click to reset.</source>
      <translation>混音超過滿刻度，峰值 {0:+.1f} dB。請降低音量或開啟限幅器，以免失真。</translation>
    </message>
    <message>
      <source>This model asks you to sign in and accept its terms on Hugging Face. UVR can't do that for you. Download the files in your browser and use the Manual tab.</source>
      <translation>此模型需在 Hugging Face 登入並接受使用條款。請自行同意條款並下載後手動安裝。</translation>
    </message>
    <message>
      <source>This model cannot run on your graphics card with this build of UVR.

Please turn off GPU Conversion in Run Options and try again. UVR will then use the CPU, which is slower.</source>
      <translation>此版 UVR 無法在當前顯示卡上執行此模型。請在執行選項中關閉 GPU 加速。</translation>
    </message>
    <message>
      <source>This model card was made for a newer UVR. Update UVR, or use the Manual tab.</source>
      <translation>此模型卡需要新版 UVR，請更新或改用手動安裝。</translation>
    </message>
    <message>
      <source>This model file does not say which parameters it needs. "{param}" is the most common set, so it is selected as a guess. If the model sounds wrong, change it here and try another one, or ask the model's author.</source>
      <translation>模型未指定引數，暫選最常用的「{param}」。若效果不對，請改用其他引數或諮詢作者。</translation>
    </message>
    <message>
      <source>This model has no alias.</source>
      <translation>此模型沒有別名。</translation>
    </message>
    <message>
      <source>This model is already installed as "{where}" with the alias "{alias}".</source>
      <translation>此模型已安裝為「{where}」，別名為「{alias}」。</translation>
    </message>
    <message>
      <source>This model is already installed as "{where}".</source>
      <translation>此模型已安裝為「{where}」。</translation>
    </message>
    <message>
      <source>This model is already installed.</source>
      <translation>此模型已安裝。</translation>
    </message>
    <message>
      <source>This model isn't a {network} model.</source>
      <translation>這不是 {network} 模型。</translation>
    </message>
    <message>
      <source>This model needs a network pack.</source>
      <translation>此模型需要網路包。</translation>
    </message>
    <message>
      <source>This model needs its yaml config. Add it after the model file.</source>
      <translation>請在模型檔案後新增配套的 YAML 配置。</translation>
    </message>
    <message>
      <source>This model needs {needed} free on the drive of your models folder, and {free} is free.</source>
      <translation>模型所在磁碟需要 {needed} 可用空間，目前只有 {free}。</translation>
    </message>
    <message>
      <source>This model uses a network this UVR does not have. Update UVR and try again.</source>
      <translation>當前 UVR 缺少此網路，請更新後重試。</translation>
    </message>
    <message>
      <source>This model uses a network this UVR doesn't have. Update UVR and try again.</source>
      <translation>此版 UVR 不支援該網路，請更新後重試。</translation>
    </message>
    <message>
      <source>This model's makers ask you to sign in to Hugging Face and accept their terms before you download it, so UVR can't download it for you and it has no box to tick. Click it to see the steps: download the file from its page, then add it with Install Model on the Manual tab.</source>
      <translation>這個模型的作者要求你先登入 Hugging Face 並接受他們的條款才能下載，所以 UVR 無法替你下載，這個模型前面也就沒有核取方塊。點選這個模型可以檢視步驟：從它的頁面下載檔案，然後在「安裝模型」的「手動」選項卡中新增。</translation>
    </message>
    <message>
      <source>This model's makers ask you to sign in to Hugging Face and accept their terms before you download it, so UVR can't download it for you. Click it to see the steps and open its page.</source>
      <translation>這個模型的作者要求你先登入 Hugging Face 並接受他們的條款才能下載，所以 UVR 無法替你下載。點選它可以檢視步驟並開啟它的頁面。</translation>
    </message>
    <message>
      <source>This model's makers ask you to sign in to Hugging Face and accept their terms before you download it. UVR can't do that for you, so here's how to get it yourself:</source>
      <translation>這個模型的作者要求你先登入 Hugging Face 並接受他們的條款才能下載。UVR 無法替你完成這一步，下面是自己獲取它的方法：</translation>
    </message>
    <message>
      <source>This network pack differs from the one with the same version used here before, so UVR did not load it.</source>
      <translation>網路包與之前使用的同版本內容不同，未載入。</translation>
    </message>
    <message>
      <source>This network pack was withdrawn, so UVR did not load it.</source>
      <translation>網路包已撤回，未載入。</translation>
    </message>
    <message>
      <source>This only applies while Use Limiter is off.
- On: the default. The whole result is turned down until its loudest peak is just under full scale, so nothing clips (gets cut off and distorts). It will be quieter than the reference.
- Off: the result is saved exactly as matched, as loud as the reference, with peaks that can go past full scale.
Please Note: If you turn it off, choose a float WAV Type on the General page. Other WAV Types can't store those peaks, so they get clipped in the file.
Note: With What to Match on Tone only and the limiter off, Normalize Result stays off, because normalizing would change the loudness you asked to keep.</source>
      <translation>僅在關閉限幅器時生效。預設降低整體電平以防削波。若關閉，請選浮點 WAV 以儲存超出滿刻度的峰值。僅匹配音色時保持關閉。</translation>
    </message>
    <message>
      <source>This option allows users to choose a new alias for the chosen model.</source>
      <translation>為所選模型更改別名。</translation>
    </message>
    <message>
      <source>This option allows users to choose an alias for the installed model.</source>
      <translation>為已安裝模型指定別名。</translation>
    </message>
    <message>
      <source>This page has no UVR card yet (a file named uvr.json), so UVR can't install from it by itself. Download the model in your browser, then use the Manual tab.</source>
      <translation>頁面缺少模型卡 uvr.json，無法自動安裝。請下載後手動安裝。</translation>
    </message>
    <message>
      <source>This remix is already made. Try Another makes a different version.</source>
      <translation>此混音已生成。點選「嘗試其他版本」可建立不同版本。</translation>
    </message>
    <message>
      <source>This run: {0}, Sample Mode ({1}s).</source>
      <translation>本次執行：{0}，試聽模式（{1} 秒）。</translation>
    </message>
    <message>
      <source>This run: {0}.</source>
      <translation>本次執行：{0}。</translation>
    </message>
    <message>
      <source>This tool allows users to import models directly into UVR.
Upon model selection, a separate configuration window will
appear if it is not recognized by the application.</source>
      <translation>將模型直接匯入 UVR。選定模型後可在配置視窗設定引數。</translation>
    </message>
    <message>
      <source>This version can be heard again when processing is done.</source>
      <translation>處理完成後可再次試聽此版本。</translation>
    </message>
    <message>
      <source>This version of Matchering is not the one UVR was built with, so the options on the Matchering settings can't be used with it. Please reinstall UVR. To run it anyway, set What to Match back to Loudness and Tone, Tone Match Amount to 100% and turn Keep Stereo Width off.</source>
      <translation>Matchering 版本不匹配，請重灌 UVR。臨時使用可選擇「響度與音色」、音色匹配 100% 並關閉保持立體聲寬度。</translation>
    </message>
    <message>
      <source>This version of UVR cannot use the {0} graphics card, so UVR will use the CPU. UVR has a second installer for NVIDIA cards that supports it.</source>
      <translation>這個版本的 UVR 無法使用 {0} 顯示卡，所以 UVR 會使用 CPU。UVR 還有一個面向 NVIDIA 顯示卡的安裝程式，支援這張顯示卡。</translation>
    </message>
    <message>
      <source>This version of UVR cannot use the {0} graphics card, so this run uses the CPU. UVR has a second installer for NVIDIA cards that supports it.</source>
      <translation>此版 UVR 不支援 {0} 顯示卡，本次使用 CPU。另有支援該卡的 NVIDIA 專用安裝包。</translation>
    </message>
    <message>
      <source>This version of UVR does not support the {0}. Defaulting to CPU.</source>
      <translation>此版 UVR 不支援 {0}，改用 CPU。</translation>
    </message>
    <message>
      <source>This will stop the current process before it finishes.

Are you sure you want to stop?</source>
      <translation>當前任務尚未完成，確定要停止嗎？</translation>
    </message>
    <message>
      <source>This works when the Pre-process Model is on and you chose a single stem of a multi-stem model, or the main model is an instrument model. Besides the usual files, UVR writes the instrumental mixture: the music without the vocals and without that stem.
- For a multi-stem model with Combine Stems on, it is the model's other stems added together, leaving out Vocals.
- For a multi-stem model with Combine Stems off, and for every instrument model, it is the Pre-process Model's instrumental with the stem taken out.
For a Demucs model, Combine Stems is on the Demucs page of the Settings Guide, where it is on by default. For the other multi-stem models, it is on the Roformer &amp; MDX23C page.
It is not saved in a 4 Stem Ensemble or when you chose All Stems.</source>
      <translation>啟用預處理並選擇多分軌模型的單條分軌等情況下生效。</translation>
    </message>
    <message>
      <source>Tick the models you no longer need, then click Delete Selected Models. They go to the Recycle Bin (the Trash on a Mac), so you can still bring one back.</source>
      <translation>勾選你不再需要的模型，然後點選「刪除所選模型」。它們會移到回收站（Mac 上是廢紙簍），所以你仍然可以找回。</translation>
    </message>
    <message>
      <source>Tick the models you no longer need, then click Delete Selected Models. They go to the {0}, so you can bring one back from there if you change your mind.</source>
      <translation>勾選你不再需要的模型，然後點選「刪除所選模型」。它們會移到{0}，如果你改變主意，可以從那裡找回。</translation>
    </message>
    <message>
      <source>Tick the models you want to delete first.</source>
      <translation>請先勾選要刪除的模型。</translation>
    </message>
    <message>
      <source>Time Correction</source>
      <translation>時間校正</translation>
    </message>
    <message>
      <source>Time Elapsed: {elapsed}</source>
      <translation>已用時間：{elapsed}</translation>
    </message>
    <message>
      <source>Time Stretch</source>
      <translation>時間拉伸</translation>
    </message>
    <message>
      <source>Time Stretch &amp; Pitch</source>
      <translation>時間拉伸與音高</translation>
    </message>
    <message>
      <source>Time Stretch and Change Pitch need the Rubber Band command line tool (rubberband). It is bundled with the Windows and macOS builds. On Linux install the rubberband-cli package, or put the rubberband binary next to the application or on the PATH.</source>
      <translation>時間拉伸和變調需要 Rubber Band 命令列工具（rubberband），Windows 版已附帶。</translation>
    </message>
    <message>
      <source>Time Stretch speeds up or slows down every input file by the Rate you set, and keeps the pitch where it is.
- 1.0: leaves the track unchanged.
- 2.0: twice as fast, and half as long.
- 0.5: half as fast, and twice as long.
The output file name ends in _time_stretched, and it's saved at 44.1 kHz.
Note: This tool needs the Rubber Band command line program. The window tells you if it can't find it.</source>
      <translation>按指定速率加快或放慢每個輸入檔案，保持音高不變。</translation>
    </message>
    <message>
      <source>Time Window</source>
      <translation>時間視窗</translation>
    </message>
    <message>
      <source>Time remaining: Estimating...</source>
      <translation>剩餘時間：正在估算...</translation>
    </message>
    <message>
      <source>Time remaining: about {0}</source>
      <translation>剩餘時間：約 {0}</translation>
    </message>
    <message>
      <source>Timed out while downloading {name} from {host} (tried {tries} times)</source>
      <translation>下載 {name} 超時，來源為 {host}（已嘗試 {tries} 次）</translation>
    </message>
    <message>
      <source>Timing</source>
      <translation>時序</translation>
    </message>
    <message>
      <source>To save one stem only, choose that stem in Output Stems.</source>
      <translation>若只需一條分軌，請在輸出分軌中選擇該軌。</translation>
    </message>
    <message>
      <source>Told by the names of the network's modules.{note}</source>
      <translation>根據網路模組名稱識別。{note}</translation>
    </message>
    <message>
      <source>Tone Match Amount</source>
      <translation>音色匹配量</translation>
    </message>
    <message>
      <source>Tone Match Detail</source>
      <translation>音色匹配細節</translation>
    </message>
    <message>
      <source>Tone only</source>
      <translation>僅音色</translation>
    </message>
    <message>
      <source>Tools that work on two files show two file rows in place of the usual input list. Align Inputs and Key &amp; Tempo Match call them Track A and Track B. Matchering and Phase Swapper call them Target Audio and Reference Audio.
- The button on a row picks a file. You can also drop a file onto the row.
- Drop two files between the rows and the first goes to the top row, the second to the bottom one. Both rows light up to show it. Drop several files onto one row and they all go into that row's batch list.
- Right click a path and choose Clear to empty that row and its batch list.
- Clicking the path opens that track's window. It shows the waveform and the length, and has the In and Out points for choosing a part of the track, Full Track to use all of it again, and Choose File to pick another file.
- When you have chosen a part of the track, the row shows that range beside the path.
- Batch Pairs queues several pairs, each with its own ranges. The rows then show how many pairs are queued, and clicking a path opens the batch window.</source>
      <translation>雙檔案工具用兩行檔案代替一般輸入列表，分別選擇兩條音軌。</translation>
    </message>
    <message>
      <source>Torch Version: {0}</source>
      <translation>Torch 版本：{0}</translation>
    </message>
    <message>
      <source>Track</source>
      <translation>音軌</translation>
    </message>
    <message>
      <source>Track A</source>
      <translation>A 軌</translation>
    </message>
    <message>
      <source>Track A and Track B</source>
      <translation>A 軌和 B 軌</translation>
    </message>
    <message>
      <source>Track A is mono: downmixing Track B</source>
      <translation>A 軌為單聲道，正在將 B 軌混為單聲道</translation>
    </message>
    <message>
      <source>Track A or Track B is too short for the Legacy (UVR5) alignment, which needs at least two seconds of each. Choose another alignment mode, or use longer files.</source>
      <translation>舊版（UVR5）對齊要求兩軌各至少兩秒，請選擇更長的音軌。</translation>
    </message>
    <message>
      <source>Track A would play {ratio:.2f}x {word}. If the tracks share a feel, one of them was counted in half or double time: use the half and double buttons beside the BPM.</source>
      <translation>A 軌將以 {ratio:.2f} 倍速播放（{word}）。若聽感相近，可能誤判為半速或倍速，請使用 BPM 旁的按鈕調整。</translation>
    </message>
    <message>
      <source>Track A: {0}</source>
      <translation>A 軌：{0}</translation>
    </message>
    <message>
      <source>Track A: {0}.</source>
      <translation>A 軌：{0}。</translation>
    </message>
    <message>
      <source>Track A: {values}</source>
      <translation>A 軌：{values}</translation>
    </message>
    <message>
      <source>Track B</source>
      <translation>B 軌</translation>
    </message>
    <message>
      <source>Track B has to be at the same volume as Track A, or the shared sound won't cancel fully.
- Automatic: the default. One volume adjustment per channel for the whole track. Right for two versions of the same master.
- Adaptive: follows the volume as the track plays. Use it for versions with different fades or different compression. The lined up Track B is saved with these volume changes, so it can dip where the two tracks differ, such as where the song has vocals. Choose Automatic if you want the lined up Track B at one steady volume.
- Manual: applies the Manual Gain you set.
- None: leaves Track B's volume unchanged.
The report in the console says how much gain was applied.</source>
      <translation>音軌 B 的音量必須與音軌 A 相同，否則兩者共有的聲音無法完全抵消。
- 自動：預設值。整條音軌的每個聲道各做一次音量調整。適合同一母帶的兩個版本。
- 自適應：隨著音軌播放跟蹤音量變化。適用於淡入淡出或壓縮不同的版本。對齊後的音軌 B 會帶著這些音量變化儲存，所以在兩條音軌不同的地方（例如歌曲有人聲的地方）音量可能會降低。如果你希望對齊後的音軌 B 保持穩定的音量，請選擇「自動」。
- 手動：應用你設定的「手動增益」。
- 無：不改變音軌 B 的音量。
控制台中的報告會顯示應用了多少增益。</translation>
    </message>
    <message>
      <source>Track B is in time with Track A</source>
      <translation>B 軌與 A 軌同步</translation>
    </message>
    <message>
      <source>Track B is mono: using it for every channel of Track A</source>
      <translation>B 軌為單聲道，將用於 A 軌的每個聲道</translation>
    </message>
    <message>
      <source>Track B is {ms:.3f} ms {side} ({samples:.2f} samples)</source>
      <translation>B 軌偏差 {ms:.3f} 毫秒，方向為{side}（{samples:.2f} 個取樣點）</translation>
    </message>
    <message>
      <source>Track B is {sr_b} Hz, resampling it to Track A's {sr} Hz</source>
      <translation>B 軌為 {sr_b} Hz，正在重取樣至 A 軌的 {sr} Hz</translation>
    </message>
    <message>
      <source>Track B looks {looks} against Track A, the polarity setting is {polarity} and was kept</source>
      <translation>B 軌相對 A 軌似乎{looks}，仍保留極性設定「{polarity}」</translation>
    </message>
    <message>
      <source>Track B: {0}</source>
      <translation>B 軌：{0}</translation>
    </message>
    <message>
      <source>Track B: {values}</source>
      <translation>B 軌：{values}</translation>
    </message>
    <message>
      <source>Track Windows and Pair Ranges</source>
      <translation>音軌視窗與配對範圍</translation>
    </message>
    <message>
      <source>Track {0} of {1}</source>
      <translation>第 {0} 軌，共 {1} 軌</translation>
    </message>
    <message>
      <source>Transcribing the {stem} stem.</source>
      <translation>正在為 {stem} 分軌轉譜。</translation>
    </message>
    <message>
      <source>Transient Detector</source>
      <translation>瞬態檢測器</translation>
    </message>
    <message>
      <source>Transients</source>
      <translation>瞬態</translation>
    </message>
    <message>
      <source>Transpose</source>
      <translation>移調</translation>
    </message>
    <message>
      <source>Transpose needs Rubber Band, which was not found</source>
      <translation>未找到移調所需的 Rubber Band</translation>
    </message>
    <message>
      <source>Trash</source>
      <translation>廢紙簍</translation>
    </message>
    <message>
      <source>Trim to Shortest</source>
      <translation>裁至最短</translation>
    </message>
    <message>
      <source>Trims the very top frequencies of the song to the model's range before the second stem is made, so both stems end at the same frequency. On by default. Turn it off only if you want the second stem to keep the song's full top end.</source>
      <translation>生成次分軌前，將原曲高頻裁至模型處理範圍，使兩軌頻率範圍一致。</translation>
    </message>
    <message>
      <source>Troubleshooting</source>
      <translation>故障排查</translation>
    </message>
    <message>
      <source>Try Again</source>
      <translation>重試</translation>
    </message>
    <message>
      <source>Try Another</source>
      <translation>嘗試其他版本</translation>
    </message>
    <message>
      <source>Try Manual Download</source>
      <translation>嘗試手動下載</translation>
    </message>
    <message>
      <source>Tsurumeso</source>
      <translation>Tsurumeso</translation>
    </message>
    <message>
      <source>Turn on Match Key to Track B or Match Tempo to Track B (or both) for Key &amp; Tempo Match.</source>
      <translation>請啟用「匹配 B 軌調性」或「匹配 B 軌速度」，也可同時啟用。</translation>
    </message>
    <message>
      <source>Turn on Match Key, Match Tempo or both.</source>
      <translation>請啟用匹配調性或匹配速度，也可同時啟用。</translation>
    </message>
    <message>
      <source>Turn this down when the full tone match is too much, for example when the reference is much brighter or darker than your mix.
- 100%: the full match, the default, and what earlier versions always did.
- 50%: the target moves about halfway toward the reference's tone.
- 0%: the tone isn't changed at all, the same as Loudness only.
The loudness is still matched at every amount, unless What to Match is Tone only.</source>
      <translation>若完全匹配後聲音過亮或過暗，請降低此值。</translation>
    </message>
    <message>
      <source>Turns off all movement in the window. The Advanced Controls open at once instead of sliding, and the banner stands still.</source>
      <translation>關閉全部動畫。高階控制會立即展開，橫幅保持靜止。</translation>
    </message>
    <message>
      <source>Turns on the secondary models chosen in this group, so they run along with the main model and are blended into its result. Off by default.</source>
      <translation>啟用本組所選輔助模型，將其結果混入主模型。</translation>
    </message>
    <message>
      <source>Turns red when what you hear gets louder than an audio file can hold, and stays red. Exported like that, the mix would distort. Turn the mix down or turn the Limiter on, then click CLIP to reset it.</source>
      <translation>超過滿刻度時變紅。直接匯出可能造成削波失真。</translation>
    </message>
    <message>
      <source>Turns red when what you hear goes over full scale, and stays red until the mix changes or you click it. With the limiter on it stays off.</source>
      <translation>超過滿刻度時變紅，直至修改混音或點選指示器。</translation>
    </message>
    <message>
      <source>Two bass lines or two kicks at once sound muddy. Everything below this frequency is taken out of a placed part, and the main track's own low end stays clean.
- A Bass track works the other way around: it keeps its low end and the main track's is taken out under it.
- A Drums track keeps its kick, with a much lower cut.</source>
      <translation>兩條貝斯或底鼓同時播放可能渾濁。新聲部會濾除此頻率以下的聲音。</translation>
    </message>
    <message>
      <source>Two folders are made inside the output folder, so the results of different models stay apart:
- The first is named after the model.
- The second, inside it, is named after the song.
The check box is labeled Generate Model Folder.
Note: It doesn't apply to ensembles (several models combined into one result).</source>
      <translation>在輸出目錄中按模型名和歌曲名分兩級儲存結果。</translation>
    </message>
    <message>
      <source>Two recordings made on different devices run at very slightly different speeds. They can start together and still be audibly apart a few minutes later. Clock Drift Correction measures that difference and stretches Track B to follow Track A, so the end of the song cancels as cleanly as the start.
- On: the default.
- Off: Track B's speed is left alone.
Please Note:
- It needs more than a minute of audio. A drift too small to measure reliably isn't corrected.
- The report in the console says what drift was found and whether it was corrected.
- The switch is in the Advanced Controls drawer and on the Align Inputs page of the Settings Guide.</source>
      <translation>不同裝置錄製的音訊速度可能略有不同，開頭同步但後面逐漸偏離。</translation>
    </message>
    <message>
      <source>Two switches that apply to every run. GPU Conversion uses your graphics card, which is much faster. Sample Mode processes only a short clip of each track so you can test quickly.</source>
      <translation>GPU 加速使用顯示卡處理，試聽模式只處理短片段。</translation>
    </message>
    <message>
      <source>Two tabs for your installed models. Details shows one model's file, alias and settings. Delete Models is where you delete the models you no longer need.</source>
      <translation>已安裝模型的兩個選項卡。「詳情」顯示單個模型的檔案、別名和設定。「刪除模型」用來刪除你不再需要的模型。</translation>
    </message>
    <message>
      <source>Two tensors of the file lie over the same bytes: it is damaged or was made to mislead.</source>
      <translation>檔案中的兩個張量佔用了同一段資料，檔案可能已損壞或被篡改。</translation>
    </message>
    <message>
      <source>Two ways to install a model. From Hugging Face: paste the link of the model's page and UVR does the rest. Manual: install a model file you already downloaded.</source>
      <translation>可貼上 Hugging Face 模型頁面連結自動安裝，或手動選擇本地檔案安裝。</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>型別</translation>
    </message>
    <message>
      <source>Type an alias first.</source>
      <translation>請先輸入別名。</translation>
    </message>
    <message>
      <source>Type: {kind}</source>
      <translation>型別：{kind}</translation>
    </message>
    <message>
      <source>UNIVERSR</source>
      <translation>UNIVERSR</translation>
    </message>
    <message>
      <source>UVR "Buy Me a Coffee" Link</source>
      <translation>UVR「請我喝杯咖啡」連結</translation>
    </message>
    <message>
      <source>UVR 'Buy Me a Coffee' Link</source>
      <translation>UVR「請我喝杯咖啡」連結</translation>
    </message>
    <message>
      <source>UVR Closed Unexpectedly</source>
      <translation>UVR 意外退出</translation>
    </message>
    <message>
      <source>UVR Error Log</source>
      <translation>UVR 錯誤日誌</translation>
    </message>
    <message>
      <source>UVR License Information</source>
      <translation>UVR 許可證資訊</translation>
    </message>
    <message>
      <source>UVR Patreon Link</source>
      <translation>UVR Patreon 連結</translation>
    </message>
    <message>
      <source>UVR Runs Entirely on Your Computer</source>
      <translation>UVR 完全在本機執行</translation>
    </message>
    <message>
      <source>UVR already has this network built in, so the pack is not needed and was not loaded.</source>
      <translation>UVR 已內建此網路，無需載入網路包。</translation>
    </message>
    <message>
      <source>UVR can only check language files that are Qt Linguist text files (.ts), and this isn't one. There's no way to check a compiled file (.qm). Please ask its maker for the .ts file.</source>
      <translation>UVR 只能檢查 Qt Linguist 文本格式（.ts）的語言檔案，而這個檔案不是。已編譯的檔案（.qm）無法檢查。請向製作者索取 .ts 檔案。</translation>
    </message>
    <message>
      <source>UVR can't build the network this DeFormer file describes, so it wasn't installed.</source>
      <translation>UVR 無法構建此 DeFormer 檔案所描述的網路，因此未安裝。</translation>
    </message>
    <message>
      <source>UVR can't open that page. Check the link. If the page is private, UVR can't sign in to Hugging Face for you: download the files in your browser and use the Manual tab.</source>
      <translation>無法開啟頁面，請檢查連結。私人頁面需自行登入 Hugging Face 下載並手動安裝。</translation>
    </message>
    <message>
      <source>UVR can't read this link. Copy it again from the model's page.</source>
      <translation>無法讀取連結，請從模型頁面重新複製。</translation>
    </message>
    <message>
      <source>UVR can't read this model: {reason}</source>
      <translation>無法讀取模型：{reason}</translation>
    </message>
    <message>
      <source>UVR can't tell which network this model is. Add its yaml config, or name the network with --network.</source>
      <translation>無法判斷模型的網路型別。請新增 YAML 配置或用 --network 指定。</translation>
    </message>
    <message>
      <source>UVR can't use this file. It's damaged, too large, not saved as UTF-8, or holds something a language file never needs.</source>
      <translation>UVR 無法使用這個檔案。它已損壞、太大、沒有以 UTF-8 儲存，或者包含語言檔案根本不需要的內容。</translation>
    </message>
    <message>
      <source>UVR can't use this page's uvr.json. {reason}</source>
      <translation>無法使用此頁的 uvr.json。{reason}</translation>
    </message>
    <message>
      <source>UVR cannot install this file. {0}</source>
      <translation>無法安裝此檔案。{0}</translation>
    </message>
    <message>
      <source>UVR cannot save files to that folder. It may no longer exist, it may be read-only, or you may not have permission to write there.

Please choose another folder.</source>
      <translation>無法儲存到該資料夾。請確認目錄存在、未設為只讀且有寫入許可權。</translation>
    </message>
    <message>
      <source>UVR cannot save files to the selected folder. It may be read-only, or you may not have permission to write there.</source>
      <translation>無法儲存到所選資料夾，請檢查只讀狀態和寫入許可權。</translation>
    </message>
    <message>
      <source>UVR cannot use the selected input.

Please make sure the file still exists and is an audio file, then try again.</source>
      <translation>無法使用所選輸入。請確認檔案存在且為音訊檔案。</translation>
    </message>
    <message>
      <source>UVR closed unexpectedly the last time it was open.

Would you like to save a report? You can send it when you report the problem, and it helps get it fixed.</source>
      <translation>UVR 上次意外退出。是否儲存報告以便反饋問題？</translation>
    </message>
    <message>
      <source>UVR comes with a command line version, UVR_CLI.exe. It sits next to UVR.exe in the folder UVR is installed in, and it separates songs without opening the window, so you can use it in your own scripts or on a server.
With this option ticked, UVR adds its folder to your PATH. The PATH is the list of folders Windows looks in when you type the name of a program, so you can type UVR_CLI from anywhere instead of the full path to the file.
- It only changes your own Windows account, and it doesn't need administrator rights.
- Command windows that are already open won't see the change. Close them and open a new one.
- The installer has the same check box. Updates keep the entry pointing at the right folder, and uninstalling UVR takes it off again.
- Unticking it takes UVR's folder off your PATH. Nothing else on your PATH is changed.
Note: UVR's folder also holds its own copies of FFmpeg, FFprobe and Rubber Band. UVR's folder goes at the end of your PATH, so if you already have your own FFmpeg installed, Windows still finds yours first.
The command line guide (COMMAND_LINE.md) lists every command with examples. Type UVR_CLI --help for a short summary.</source>
      <translation>UVR 附帶命令列工具 UVR_CLI.exe，與 UVR.exe 位於同一安裝目錄。</translation>
    </message>
    <message>
      <source>UVR could not check for updates. Please check your internet connection and try again.</source>
      <translation>無法檢查更新，請檢查網路後重試。</translation>
    </message>
    <message>
      <source>UVR could not find a file it needed for this run. The Error Log usually names the file.

Please do the following:

1. Make sure your input files have not been moved, renamed or deleted since you added them.
2. Make sure the output folder still exists.
3. Then try again.

If this error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log.</source>
      <translation>找不到任務所需檔案。請檢視錯誤日誌中的檔名，確認相關檔案仍在原位置。</translation>
    </message>
    <message>
      <source>UVR could not find the chosen model, or the model has no settings yet.

Please do the following:

1. Make sure every model you selected is still in the models folder. Open Models Folder on the General page of the Settings Guide takes you there.
2. If a model is missing, download it again from the Download Center.
3. If you installed the model yourself, choose it and use Edit Model Config at the bottom of the model list to give it its settings.
4. Then try again.</source>
      <translation>找不到所選模型或缺少設定。請確認模型檔案及配置齊全。</translation>
    </message>
    <message>
      <source>UVR could not find the files of the selected Demucs model.

Please do the following:

1. Download the model again from the Download Center.
2. If you added the model yourself, make sure all of its files are in the Demucs models folder. Open Models Folder on the Demucs page of the Settings Guide takes you there.
3. Then try again.</source>
      <translation>找不到所選 Demucs 的模型檔案。請重新下載模型並檢查目錄。</translation>
    </message>
    <message>
      <source>UVR could not find this MDX-Net model on your computer.

Please do the following:

1. Make sure the model is still in the MDX-Net models folder. Open Models Folder on the MDX-Net page of the Settings Guide takes you there.
2. If it is missing, download it again from the Download Center, or add it again if you installed it yourself.
3. Then try again.

If the error persists, please reinstall UVR or report the issue.</source>
      <translation>本機找不到此 MDX-Net 模型，請確認模型檔案仍在對應目錄。</translation>
    </message>
    <message>
      <source>UVR could not find {0} in the models folder. It may have been moved, renamed or deleted.</source>
      <translation>模型資料夾中找不到 {0}，可能已移動、改名或刪除。</translation>
    </message>
    <message>
      <source>UVR could not open an audio file.

This could be due to one of the following:

1. The input file is damaged, or it is not an audio file.
2. The drive you are saving to is low on space.
3. The output folder no longer exists.
4. UVR does not have permission to use the file or the folder.

Please check each of these, then try again.</source>
      <translation>無法開啟音訊。請檢查檔案是否損壞、格式是否支援及 FFmpeg 是否可用。</translation>
    </message>
    <message>
      <source>UVR could not open this file. Either its format is not supported, or FFmpeg, the program UVR uses to read less common formats, is missing.

Please do the following:

1. Make sure the file is an audio or video file that FFmpeg can read.
2. If FFmpeg is missing, install it. The FFmpeg entry under Resources in the Help Guide links to an installation guide.
3. Restart UVR, then try again.

Please Note: Until FFmpeg is installed, UVR can still open WAV, FLAC, OGG, AIFF and MP3 files.

If this error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log.</source>
      <translation>無法開啟檔案。可能格式不受支援或缺少 FFmpeg。</translation>
    </message>
    <message>
      <source>UVR could not save an audio file.

This could be due to one of the following:

1. The drive you are saving to is low on space.
2. The output folder no longer exists.
3. UVR does not have permission to write to that folder.

Please check each of these, then try again.</source>
      <translation>無法儲存音訊。請檢查磁碟空間、資料夾許可權和檔案佔用情況。</translation>
    </message>
    <message>
      <source>UVR could not save {0}.

{1}

Please choose another location and try again.</source>
      <translation>無法儲存 {0}。{1}

請換一個位置重試。</translation>
    </message>
    <message>
      <source>UVR could not start the update.

{error}

Please open the download page to get it.</source>
      <translation>UVR 無法開始更新。

{error}

請開啟下載頁面獲取更新。</translation>
    </message>
    <message>
      <source>UVR could not tell what this checkpoint is.</source>
      <translation>無法識別檢查點型別。</translation>
    </message>
    <message>
      <source>UVR could not tell what this checkpoint is. {0}</source>
      <translation>無法識別檢查點型別。{0}</translation>
    </message>
    <message>
      <source>UVR could not write down which network packs it used, so it did not load the pack.</source>
      <translation>無法記錄已使用的網路包，未載入此包。</translation>
    </message>
    <message>
      <source>UVR couldn't reach Hugging Face. Check your internet connection and try again.</source>
      <translation>無法連線 Hugging Face，請檢查網路後重試。</translation>
    </message>
    <message>
      <source>UVR couldn't read the page. {0}</source>
      <translation>無法讀取頁面。{0}</translation>
    </message>
    <message>
      <source>UVR did not accept the network pack {name}: {reason}</source>
      <translation>UVR 未接受網路包 {name}：{reason}</translation>
    </message>
    <message>
      <source>UVR did not download {name} ({why}).</source>
      <translation>未下載 {name}（{why}）。</translation>
    </message>
    <message>
      <source>UVR does not have permission to read or write one of the files in this run.

Please do the following:

1. Make sure the input files can be opened and the output folder can be written to.
2. Close any other program that has these files open.
3. Then try again.</source>
      <translation>沒有讀寫檔案的許可權。請檢查輸入檔案、輸出目錄許可權及檔案佔用情況。</translation>
    </message>
    <message>
      <source>UVR does not know this model's settings and nothing supplied them.</source>
      <translation>UVR 不知道此模型的引數，也未提供相關配置。</translation>
    </message>
    <message>
      <source>UVR found no graphics card it can use, so it runs on the processor (CPU), which is slower. Each kind of card needs the version of UVR made for it: NVIDIA, AMD Radeon, or DirectML for older AMD cards and Intel cards.</source>
      <translation>未檢測到可用顯示卡，將使用較慢的 CPU 處理。請確認所裝版本支援當前顯示卡。</translation>
    </message>
    <message>
      <source>UVR installs from a model's main page or a plain branch.</source>
      <translation>只支援從模型主頁或普通分支安裝。</translation>
    </message>
    <message>
      <source>UVR is built on the work below. None of it is covered by the UVR license. Each entry belongs to its authors and has its own license. Follow a link for the project and its terms.</source>
      <translation>以下專案歸各自作者所有，適用各自的許可證，不在 UVR 許可證範圍內。</translation>
    </message>
    <message>
      <source>UVR is still processing. Please wait for it to finish, or stop it, before you close UVR.</source>
      <translation>UVR 仍在處理，請先等待完成或停止任務再關閉。</translation>
    </message>
    <message>
      <source>UVR is still stopping the current process. Please wait for it to finish before you close UVR.</source>
      <translation>UVR 正在停止任務，請等待停止後再關閉。</translation>
    </message>
    <message>
      <source>UVR keeps all its models in one models folder, with a subfolder for each model family. Open Model Folder, at the bottom of the model list, opens it for you.</source>
      <translation>模型儲存在 models 目錄中，每個系列各有子目錄。</translation>
    </message>
    <message>
      <source>UVR may be using the wrong graphics card.

Please do the following:

1. Open the Settings Guide and go to the General page.
2. Under Device and Performance, choose the right card in GPU Device.
3. Then try again.</source>
      <translation>UVR 可能使用了錯誤的顯示卡。請在「設定指南 &gt; 一般」中檢查 GPU 裝置。</translation>
    </message>
    <message>
      <source>UVR needs Windows 10 version 2004 or newer to use your graphics card, so UVR will use the CPU.</source>
      <translation>UVR 需要 Windows 10 版本 2004 或更新版本才能使用你的顯示卡，所以 UVR 會使用 CPU。</translation>
    </message>
    <message>
      <source>UVR never replaces a file without asking. When an output file already exists, you choose Replace, Keep Both, Skip or Cancel, and the answer can apply to the rest of the run.</source>
      <translation>同名檔案已存在時，UVR 會詢問是否替換、兩者都保留或跳過。</translation>
    </message>
    <message>
      <source>UVR never runs code from a model page, and every file is checked before it's installed. What UVR can't check is who made a model, whether its license lets you use it the way you want, or how it sounds.
- Install models from developers you know or that the community recommends.
- The author and license shown come from the model's page, as its developer wrote them.</source>
      <translation>UVR 不執行模型頁面的程式碼，安裝前會檢查檔案。仍請確認來源和許可證。</translation>
    </message>
    <message>
      <source>UVR read the model file: this is a VR 5.1 model with Out Channels {nout} and {nout_lstm}, so those are filled in.</source>
      <translation>檢測為 VR 5.1 模型，已自動填寫輸出通道 {nout} 和 {nout_lstm}。</translation>
    </message>
    <message>
      <source>UVR recognizes a model by a fingerprint (hash) of its file. If a model isn't in UVR's built-in tables, it's unrecognized, and UVR needs you to tell it how the model is set up.
- UVR asks for the model's settings once and remembers your answer.
- A wrong answer shows up as silence, noise or an "invalid dimensions" error.
- To correct the answer for one model, use Edit Model Config at the bottom of the model list.
- To forget every answer and be asked again, use Clear Auto-Set Cache on the VR Architecture or MDX-Net page of the Settings Guide.</source>
      <translation>UVR 通過檔案指紋（雜湊值）識別模型。內建表未收錄的模型需手動設定。</translation>
    </message>
    <message>
      <source>UVR relies on FFmpeg for processing non-WAV audio files.
If you are missing FFmpeg, please see the installation guide via the link provided.</source>
      <translation>部分非 WAV 格式需要 FFmpeg。若缺少，請檢視安裝說明。</translation>
    </message>
    <message>
      <source>UVR runs entirely on this computer. No audio is uploaded anywhere.</source>
      <translation>UVR 完全在本機執行，不會上傳音訊。</translation>
    </message>
    <message>
      <source>UVR stopped because of an error it does not recognize ({0}). The full details are in the Error Log.</source>
      <translation>UVR 因未知錯誤停止（{0}）。詳情見錯誤日誌。</translation>
    </message>
    <message>
      <source>UVR uses the Matchering library for the "Matchering" Audio Tool.
You can get more information on it via the link provided.</source>
      <translation>Matchering 工具使用同名庫。點選連結瞭解詳情。</translation>
    </message>
    <message>
      <source>UVR uses the Rubber Band library for the Time Stretch and Change Pitch tools.
You can get more information on it via the link provided.</source>
      <translation>時間拉伸與變調工具使用 Rubber Band 庫。點選連結瞭解詳情。</translation>
    </message>
    <message>
      <source>UVR was taken off your PATH. New command windows won't find UVR_CLI anymore.</source>
      <translation>已從 PATH 移除 UVR，新命令列視窗將無法直接使用 UVR_CLI。</translation>
    </message>
    <message>
      <source>UVR was unable to change your PATH.

{0}

Nothing was changed. Please try again, or add the folder by hand:
{1}</source>
      <translation>未能更改 PATH。{0} 未作更改。請重試或手動新增資料夾 {1}</translation>
    </message>
    <message>
      <source>UVR was unable to finish this. Nothing was changed.

{0}</source>
      <translation>UVR 無法完成此操作。沒有做任何更改。

{0}</translation>
    </message>
    <message>
      <source>UVR will close and start again. Your current settings will be saved first.

Are you sure you want to restart?</source>
      <translation>將先儲存當前設定，再關閉並重新開啟 UVR。確定重啟嗎？</translation>
    </message>
    <message>
      <source>UVR won't load this model: {reason}</source>
      <translation>UVR 不會載入此模型：{reason}</translation>
    </message>
    <message>
      <source>UVR works with a screen reader and from the keyboard alone. Every control has a name and an explanation, runs are announced, and you can adjust the text size, contrast and motion.</source>
      <translation>UVR 支援螢幕閱讀器和純鍵盤操作。各控制元件都有名稱和說明。</translation>
    </message>
    <message>
      <source>UVR {version} could not be downloaded right now. UVR tries again the next time it opens, or press Check for Updates on the General page.</source>
      <translation>UVR {version} 暫時無法下載。UVR 會在下次開啟時再試，你也可以點選「一般」頁面上的「檢查更新」。</translation>
    </message>
    <message>
      <source>UVR {version} is downloaded. It installs when you close UVR, or press Restart to Update on the General page of the Settings Guide to install it now.</source>
      <translation>UVR {version} 已下載完成。它會在你關閉 UVR 時安裝，你也可以點選「設定指南」中「一般」頁面上的「重啟以更新」立即安裝。</translation>
    </message>
    <message>
      <source>UVR {version} is downloading in the background. You can keep working, and UVR says here when it's ready.</source>
      <translation>UVR {version} 正在後臺下載。你可以繼續工作，準備好後 UVR 會在這裡告訴你。</translation>
    </message>
    <message>
      <source>UVR {version} is downloading. Press Keep Working to hide this window and go on with what you were doing. If you cancel, it picks up where it stopped the next time.</source>
      <translation>UVR {version} 正在下載。點選「繼續工作」可以隱藏這個視窗，接著做你手頭的事情。如果你取消，下次會從停下的地方接著下載。</translation>
    </message>
    <message>
      <source>UVR's model tables know this model.</source>
      <translation>UVR 的模型表已收錄此模型。</translation>
    </message>
    <message>
      <source>UVR's other windows open centered over the main window and move along with it. If you move or resize one, it stays that way until you close it.</source>
      <translation>子視窗預設相對主視窗居中並跟隨移動，手動調整後可獨立定位。</translation>
    </message>
    <message>
      <source>UVR5 Folder</source>
      <translation>UVR5 資料夾</translation>
    </message>
    <message>
      <source>UVR6 can bring your models, your settings and your saved settings and ensembles over from UVR5, so everything is here just like before. UVR5 stays exactly as it is and keeps working.</source>
      <translation>UVR6 可從 UVR5 遷移模型、設定、預設和整合方案。</translation>
    </message>
    <message>
      <source>UVR6 could not read that folder: {0}</source>
      <translation>UVR6 無法讀取此資料夾：{0}</translation>
    </message>
    <message>
      <source>UVR6 did not find UVR5 on this computer. Click Change... to choose its folder.</source>
      <translation>本機未找到 UVR5。點選「更改…」選擇所在資料夾。</translation>
    </message>
    <message>
      <source>UVR6 installs in its own folder, beside UVR5, so your UVR5 models and settings are not in it at first. Bring Over from UVR5 brings them in.
- UVR asks once, the first time it opens on a computer with UVR5. You can open it again here at any time.
- UVR finds UVR5 by itself. If it is somewhere else, click Change... and choose the folder UVR5 is installed in.
- Models: every model UVR5 has that UVR6 does not, with the settings of models you set up yourself. Models on the same drive are shared with UVR5, so they take no extra space, and they stay in UVR6 even if you uninstall UVR5.
- Settings: your chosen models, options, output format and output folder. Your theme, font, text size and language stay as they are in UVR6.
- Saved Settings and Ensembles: the ones you saved in UVR5.
Please Note: Nothing in UVR5 is changed, moved or deleted, and nothing already in UVR6 is replaced. You can press Stop at any time. It never leaves half a file behind.</source>
      <translation>UVR6 與 UVR5 分開安裝，首次使用可通過遷移功能匯入舊模型和設定。</translation>
    </message>
    <message>
      <source>UVR_CLI now works in any new command window. Windows that are already open need to be closed and opened again.</source>
      <translation>新開的命令列視窗可直接執行 UVR_CLI。已開啟的視窗請關閉後重開。</translation>
    </message>
    <message>
      <source>Ultimate Vocal Remover</source>
      <translation>Ultimate Vocal Remover</translation>
    </message>
    <message>
      <source>Ultimate Vocal Remover (Official GitHub)</source>
      <translation>Ultimate Vocal Remover（官方 GitHub）</translation>
    </message>
    <message>
      <source>Ultimate Vocal Remover {version} is available!

Would you like to download and install it now?</source>
      <translation>Ultimate Vocal Remover {version} 已經發布！

要現在下載並安裝嗎？</translation>
    </message>
    <message>
      <source>Ultimate Vocal Remover {version} is available!

Would you like to open the download page?</source>
      <translation>Ultimate Vocal Remover {version} 已釋出！要開啟下載頁面嗎？</translation>
    </message>
    <message>
      <source>Unexpected Processing Error</source>
      <translation>意外處理錯誤</translation>
    </message>
    <message>
      <source>UniverSR</source>
      <translation>UniverSR</translation>
    </message>
    <message>
      <source>UniverSR keeps the sound below half of this rate and generates everything above it.
- Auto (file rate): the recommended choice. If your file's sample rate is 8, 12, 16 or 24 kHz, that rate is used. For any other file, such as a 44.1 kHz WAV, UVR measures where the sound in the file really ends and picks the matching value. The console tells you which one it picked. If the file already has sound above 12 kHz, it picks 24 kHz, keeps everything under 12 kHz and rebuilds the rest.
- 8 kHz: for sound that ends at 4 kHz, such as a telephone recording.
- 12 kHz: for sound that ends at 6 kHz.
- 16 kHz: for sound that ends at 8 kHz.
- 24 kHz: for sound that ends at 12 kHz. The widest the model offers.
Note: Choose by where the sound really ends, not by the file's sample rate. An old telephone recording saved at 44.1 kHz is still an 8 kHz recording.</source>
      <translation>UniverSR 保留此取樣率一半以下的聲音，重新生成更高頻率的聲音。自動模式使用檔案取樣率。</translation>
    </message>
    <message>
      <source>Unknown</source>
      <translation>未知</translation>
    </message>
    <message>
      <source>Unknown audio tool: {tool}</source>
      <translation>未知音訊工具：{tool}</translation>
    </message>
    <message>
      <source>Unknown checksum algorithm {algorithm} for {name}</source>
      <translation>未知校驗演算法 {algorithm}，檔案為 {name}</translation>
    </message>
    <message>
      <source>Unrecognized Model Detected</source>
      <translation>檢測到未識別的模型</translation>
    </message>
    <message>
      <source>Unrecognized Models</source>
      <translation>未識別的模型</translation>
    </message>
    <message>
      <source>Untitled</source>
      <translation>未命名</translation>
    </message>
    <message>
      <source>Update Download Complete</source>
      <translation>更新下載完成</translation>
    </message>
    <message>
      <source>Update Found</source>
      <translation>發現更新</translation>
    </message>
    <message>
      <source>Update UVR</source>
      <translation>更新 UVR</translation>
    </message>
    <message>
      <source>Update UVR Automatically</source>
      <translation>自動更新 UVR</translation>
    </message>
    <message>
      <source>Update UVR automatically</source>
      <translation>自動更新 UVR</translation>
    </message>
    <message>
      <source>Update Windows to Use Your Graphics Card</source>
      <translation>更新 Windows 才能使用顯示卡</translation>
    </message>
    <message>
      <source>Upload these {n} files to your model's Hugging Face page, all in the same folder:</source>
      <translation>請將以下 {n} 個檔案上傳到 Hugging Face 模型頁面的同一資料夾中：</translation>
    </message>
    <message>
      <source>Upscale Audio (AudioSR)</source>
      <translation>音訊超解析度（AudioSR）</translation>
    </message>
    <message>
      <source>Upscale Audio (UniverSR)</source>
      <translation>音訊超解析度（UniverSR）</translation>
    </message>
    <message>
      <source>Use Case</source>
      <translation>用途</translation>
    </message>
    <message>
      <source>Use DirectML</source>
      <translation>使用 DirectML</translation>
    </message>
    <message>
      <source>Use DirectML (experimental, non-NVIDIA GPUs)</source>
      <translation>使用 DirectML（實驗功能，適用於非 NVIDIA 顯示卡）</translation>
    </message>
    <message>
      <source>Use Input Folder</source>
      <translation>使用輸入資料夾</translation>
    </message>
    <message>
      <source>Use Input Folder: each output goes beside its input</source>
      <translation>使用輸入資料夾：結果儲存在各自原始檔旁</translation>
    </message>
    <message>
      <source>Use Limiter</source>
      <translation>使用限幅器</translation>
    </message>
    <message>
      <source>Use This Plan</source>
      <translation>使用此方案</translation>
    </message>
    <message>
      <source>Use for This Model</source>
      <translation>用於此模型</translation>
    </message>
    <message>
      <source>Use it to make two songs fit together, for a mashup or a mix. Track A is the one that gets changed. Track B stays as it is.
1. Track A: choose the track to change.
2. Track B: choose the track to match.
3. Press Analyze Both. The key and the tempo (BPM, beats per minute) of each track appear on its row.
4. Correct any value that is wrong: pick another key, type a BPM, or use the ½ and ×2 buttons.
5. Press Start Processing.
What the run does:
- Match Key to Track B shifts the pitch of Track A so both songs share the same tonic (the key note, such as the C in C major).
- Match Tempo to Track B speeds up or slows down Track A to Track B's tempo.
- Both are on by default. Turn one off to match only the other.
- The result is saved under Track A's name with _(Key Matched), _(Tempo Matched) or _(Key and Tempo Matched).
- When Track A already matches, nothing is written.
Note: This tool needs the Rubber Band program installed.</source>
      <translation>調整 A 軌，使其與 B 軌匹配，B 軌保持不變。適合混搭和混音。</translation>
    </message>
    <message>
      <source>Use it while the song plays to hear exactly what AutoMashup added.
- Remix: the main track with the parts layered in.
- Main Track: your main track as it is, without anything added.
Nothing stops or starts over when you switch.</source>
      <translation>播放時切換混音和主軌獨聽，比較新增的聲部。</translation>
    </message>
    <message>
      <source>Use this answer for the other existing files in this run</source>
      <translation>本次任務中其他同名檔案也按此方式處理</translation>
    </message>
    <message>
      <source>User Download Codes</source>
      <translation>使用者下載碼</translation>
    </message>
    <message>
      <source>Uses a MedleyVox model to split two singers out of one vocal recording, such as a duet or a lead with a harmony. The results are saved as &lt;name&gt;_(Voice 1) and &lt;name&gt;_(Voice 2).</source>
      <translation>使用 MedleyVox 將同一錄音中的兩位歌手分開，例如對唱或主唱與和聲。結果為 &lt;name&gt;_(Voice 1) 和 &lt;name&gt;_(Voice 2)。</translation>
    </message>
    <message>
      <source>Uses a UniverSR model to rebuild the high frequencies missing from a recording, such as an old or low quality file. The result is saved at 48 kHz as &lt;name&gt;_(Upscaled).</source>
      <translation>使用 UniverSR 重建老舊或低音質錄音中缺失的高頻。以 48 kHz 儲存為 &lt;name&gt;_(Upscaled)。</translation>
    </message>
    <message>
      <source>Uses an Apollo model to repair audio damaged by lossy compression, such as a low bitrate MP3. The result is saved under the input's name with _restored added.</source>
      <translation>使用 Apollo 修復低位元率 MP3 等有失真壓縮造成的音質損傷。</translation>
    </message>
    <message>
      <source>Uses an AudioSR model to rebuild the high frequencies missing from any recording, however much of its high end is gone. It is slow. The result is saved at 48 kHz as &lt;name&gt;_(Upscaled).</source>
      <translation>使用 AudioSR 重建錄音中丟失的高頻。以 48 kHz 儲存為 &lt;name&gt;_(Upscaled)。</translation>
    </message>
    <message>
      <source>VOLUME ADJUSTMENT</source>
      <translation>音量調整</translation>
    </message>
    <message>
      <source>VOLUME COMPENSATION</source>
      <translation>音量補償</translation>
    </message>
    <message>
      <source>VR</source>
      <translation>VR</translation>
    </message>
    <message>
      <source>VR 5.1 Model</source>
      <translation>VR 5.1 模型</translation>
    </message>
    <message>
      <source>VR ARCHITECTURE</source>
      <translation>VR 架構</translation>
    </message>
    <message>
      <source>VR ARCHITECTURE v6</source>
      <translation>VR 架構 v6</translation>
    </message>
    <message>
      <source>VR Arch</source>
      <translation>VR 架構</translation>
    </message>
    <message>
      <source>VR Architecture</source>
      <translation>VR 架構</translation>
    </message>
    <message>
      <source>VR and MDX-Net cards come in the next UVR update. Use the Manual tab for now.</source>
      <translation>後續版本將支援 VR 和 MDX-Net 模型卡，目前請使用「手動」選項卡。</translation>
    </message>
    <message>
      <source>VR batch size</source>
      <translation>VR 批次大小</translation>
    </message>
    <message>
      <source>VR batch size {batch_size}</source>
      <translation>VR 批次大小 {batch_size}</translation>
    </message>
    <message>
      <source>VR6 bass and soprano models.</source>
      <translation>VR6 低音和女高音模型。</translation>
    </message>
    <message>
      <source>Verbose Mode</source>
      <translation>詳細日誌模式</translation>
    </message>
    <message>
      <source>Verify Inputs</source>
      <translation>驗證輸入</translation>
    </message>
    <message>
      <source>Version {0} is playing. Save Remix writes it to your output folder.</source>
      <translation>正在播放版本 {0}。點選「儲存混音」寫入輸出資料夾。</translation>
    </message>
    <message>
      <source>Version {0} is ready. Click Play to hear it. Save Remix writes it to your output folder.</source>
      <translation>版本 {0} 已就緒。點選播放試聽，點選「儲存混音」寫入輸出資料夾。</translation>
    </message>
    <message>
      <source>Version {0} of {1}</source>
      <translation>版本 {0}，共 {1} 個</translation>
    </message>
    <message>
      <source>Versions</source>
      <translation>版本</translation>
    </message>
    <message>
      <source>Very High</source>
      <translation>很高</translation>
    </message>
    <message>
      <source>View Details</source>
      <translation>檢視詳情</translation>
    </message>
    <message>
      <source>View Details opens a window about one model in the Download Center. You can open it three ways:
- Click a row, then press the View Details button.
- Move to a row with the arrow keys and press Enter.
- Right click a row, or press the Menu key, and choose View Details.
What the window shows:
- The network the model is built on and the model type.
- A description, when a community contributor wrote one: what the model is best for, its strengths, its known limitations and a suggested workflow. These are listening impressions, not a measured ranking.
- The author, the repository, the license and the files.
- View Source, View Model Repository and View License buttons. Each is grayed out when the catalog has no link for it, and each asks before it opens the page.
Please Note:
- A suggested workflow is advice. The model runs fine without it.
- Most models don't have a description yet. The window tells you so instead of guessing.
- You can select and copy the text. Escape closes the window.</source>
      <translation>開啟下載中心所選模型的詳細資訊視窗。</translation>
    </message>
    <message>
      <source>View License</source>
      <translation>檢視許可證</translation>
    </message>
    <message>
      <source>View License (none declared)</source>
      <translation>檢視許可證（未宣告）</translation>
    </message>
    <message>
      <source>View License (not specified)</source>
      <translation>檢視許可證（未指定）</translation>
    </message>
    <message>
      <source>View Model Repository</source>
      <translation>檢視模型倉庫</translation>
    </message>
    <message>
      <source>View Source</source>
      <translation>檢視來源</translation>
    </message>
    <message>
      <source>Vocal Deverb Options</source>
      <translation>人聲去混響選項</translation>
    </message>
    <message>
      <source>Vocal Split Mode Options</source>
      <translation>人聲拆分模式選項</translation>
    </message>
    <message>
      <source>Vocal Split Options</source>
      <translation>人聲拆分選項</translation>
    </message>
    <message>
      <source>Vocal Splitter</source>
      <translation>人聲拆分器</translation>
    </message>
    <message>
      <source>Vocal Splitter Model</source>
      <translation>人聲拆分模型</translation>
    </message>
    <message>
      <source>Vocal Splitter Options</source>
      <translation>人聲拆分選項</translation>
    </message>
    <message>
      <source>Vocal Splitter: {set_vocal_splitter} is selected but is not installed or has no settings. No lead and backing vocal files are written in this run. Install it, or turn the Vocal Splitter off.</source>
      <translation>所選人聲拆分模型 {set_vocal_splitter} 未安裝或缺少設定，不會儲存主唱和和聲分軌。</translation>
    </message>
    <message>
      <source>Vocals</source>
      <translation>人聲</translation>
    </message>
    <message>
      <source>Vocals Only</source>
      <translation>僅人聲</translation>
    </message>
    <message>
      <source>Vocals/Instrumental</source>
      <translation>人聲 / 伴奏</translation>
    </message>
    <message>
      <source>Volume (double click for 100%)</source>
      <translation>音量（雙擊恢復 100%）</translation>
    </message>
    <message>
      <source>Volume Adjustment</source>
      <translation>音量調整</translation>
    </message>
    <message>
      <source>Volume Compensation</source>
      <translation>音量補償</translation>
    </message>
    <message>
      <source>Volume Compensation (MDX-Net)</source>
      <translation>音量補償（MDX-Net）</translation>
    </message>
    <message>
      <source>WAV TYPE</source>
      <translation>WAV 型別</translation>
    </message>
    <message>
      <source>WAV Type</source>
      <translation>WAV 型別</translation>
    </message>
    <message>
      <source>WAV Type (Audio Tools)</source>
      <translation>WAV 型別（音訊工具）</translation>
    </message>
    <message>
      <source>WAV, FLAC, OGG, AIFF and MP3 are read directly. Every other format FFmpeg can read, such as M4A or a video file, needs FFmpeg installed.</source>
      <translation>可直接讀取 WAV、FLAC、OGG、AIFF 和 MP3。M4A、影片等其他格式通過 FFmpeg 讀取。</translation>
    </message>
    <message>
      <source>WINDOW SIZE</source>
      <translation>視窗大小</translation>
    </message>
    <message>
      <source>Warning: {text}</source>
      <translation>警告：{text}</translation>
    </message>
    <message>
      <source>Warning: {warning}</source>
      <translation>警告：{warning}</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>波形</translation>
    </message>
    <message>
      <source>Waveform Ensemble</source>
      <translation>波形整合</translation>
    </message>
    <message>
      <source>Waveform with the In and Out points</source>
      <translation>帶入點和出點的波形</translation>
    </message>
    <message>
      <source>Waveforms</source>
      <translation>波形</translation>
    </message>
    <message>
      <source>Weight {0}</source>
      <translation>權重 {0}</translation>
    </message>
    <message>
      <source>What a run saves: both stems, one of them, or every stem of a multi stem model.</source>
      <translation>選擇儲存兩軌、單軌或多分軌模型的全部分軌。</translation>
    </message>
    <message>
      <source>What each run did: the model, the device, the timings and any fallback. Kept while UVR is open.</source>
      <translation>記錄當前會話中每次執行的模型、裝置、用時及備用處理方式。</translation>
    </message>
    <message>
      <source>What the model families are, what Best For means, how to find the right model for a job, and how to keep your favorites close.</source>
      <translation>瞭解模型系列、適用場景、模型選擇及收藏管理。</translation>
    </message>
    <message>
      <source>What to Match</source>
      <translation>匹配內容</translation>
    </message>
    <message>
      <source>When Level Matching is set to Manual, UVR doesn't measure the volume difference between the two tracks. It applies this gain to Track B instead.
- The range is -60 to +60 dB. Negative values make Track B quieter, positive values make it louder.
- The default is 0, which leaves the volume as it is.
Use it when you already know how much the two versions differ in level. If you don't, leave Level Matching on Automatic and let UVR measure it.</source>
      <translation>手動模式直接使用指定增益，不測量兩軌音量差。</translation>
    </message>
    <message>
      <source>When UVR doesn't recognize a model, it asks you once for the model's settings and remembers your answer.
- Clear Auto-Set Cache forgets those answers. Each of those models asks again the next time you use it.
- The button is on the VR Architecture, MDX-Net and Roformer &amp; MDX23C pages. The VR Architecture button clears the VR answers. The buttons on the MDX-Net and Roformer &amp; MDX23C pages do the same thing and clear the answers for both of those model families.</source>
      <translation>UVR 會詢問並記住未知模型的引數。清除後下次重新詢問。</translation>
    </message>
    <message>
      <source>When UVR doesn't recognize a model, it asks you once for the model's settings and remembers your answer. Clear Auto-Set Cache forgets those answers.</source>
      <translation>未識別模型的引數只需填寫一次。清除快取可重新填寫。</translation>
    </message>
    <message>
      <source>When Use Limiter is off, this turns the whole result down so its loudest peak sits just under full scale, the loudest level a file can hold. On by default. It does nothing while the limiter is on.</source>
      <translation>關閉限幅器時，降低整體電平使最高峰略低於滿刻度。</translation>
    </message>
    <message>
      <source>When a new version of UVR comes out, UVR downloads it in the background the next time it opens, then installs it when you close UVR. The next time you open UVR, it is up to date.
- Nothing is installed while UVR is open, so a process is never interrupted.
- Only the update for your build of UVR is downloaded (the regular, RTX 50, AMD or DirectML build), from UVR's own GitHub releases, and it is checked before it is installed.
- Your settings, presets and models stay as they are.
- When this is off, UVR tells you about a new version each time it opens and asks before it downloads anything.
- It is on from the start, but UVR asks you first. A little while after UVR opens for the first time, a box asks whether UVR may keep itself up to date. Nothing downloads by itself before you say yes.
Please Note: This needs an internet connection. When UVR is installed for every user of the computer, the update needs administrator rights, so UVR asks you first instead.</source>
      <translation>當 UVR 推出新版本時，UVR 會在下次開啟時在後臺下載它，然後在你關閉 UVR 時安裝。下次你開啟 UVR，它就是最新版本了。
- UVR 開啟期間不會安裝任何東西，所以處理絕不會被打斷。
- 只會下載適合你所裝版本的更新（普通版、RTX 50 版、AMD 版或 DirectML 版），來源是 UVR 自己在 GitHub 上的釋出頁，安裝前還會先檢查一遍。
- 你的設定、預設和模型都保持不變。
- 關掉這個選項後，UVR 每次開啟時都會告訴你有新版本，並在下載任何內容之前先問你。
- 這個選項一開始就是開啟的，但 UVR 會先問你。UVR 第一次開啟後不久，會彈出一個對話方塊，問你是否允許 UVR 自動保持最新。在你同意之前，不會自動下載任何東西。
請注意：這需要網路連線。如果 UVR 是為這臺電腦的所有使用者安裝的，更新需要管理員許可權，所以 UVR 會改為先問你。</translation>
    </message>
    <message>
      <source>When a run finishes and has saved files, the Finished Results window opens with the stems loaded and ready to play. With this off, the Play button on the Start Processing row opens it whenever you want it.</source>
      <translation>任務結束並儲存檔案後，結果視窗會載入分軌供試聽。</translation>
    </message>
    <message>
      <source>When an output would be saved over a file that already exists, UVR asks what to do.
- Replace: the new file takes the old one's place, but only once it's complete. A failed or stopped run leaves the old file as it was.
- Keep Both: the default. The new file gets a number, as in Song_(Vocals)_2.wav.
- Skip: that file is not written.
- Cancel: the run stops.
Please Note:
- Tick "Use this answer for the other existing files in this run" to give the same answer for the rest of the run.
- If one run writes two files with the same name, both are kept, without asking.
- The console lists every file that was saved under another name or skipped.
- Export Mix in the player asks Replace, Keep Both or Cancel.
- If Windows won't let UVR replace a file because it's open in another program, the new file is saved under its Keep Both name.</source>
      <translation>遇到同名檔案時可選擇替換、兩者都保留或跳過。替換會覆蓋舊檔案。</translation>
    </message>
    <message>
      <source>When models separate the same song, their versions of a stem are always the same length. So this mainly matters for Manual Ensemble, where you pick the files yourself.
- Pad to Longest: the default. Shorter files are extended with silence, and the result is as long as the longest file.
- Trim to Shortest: every file is cut to the length of the shortest one, so nothing is ever merged with silence.
Note: With Pad to Longest, what you hear after a shorter file has ended depends on the algorithm:
- Maximum algorithms: the longer files carry on as normal.
- Minimum algorithms: the result goes silent, because the silence is the quietest input.
- Average: the result gets quieter.
- Median: the result may go silent too.</source>
      <translation>同一首歌用不同模型分離通常長度相同，主要在手動合併不同長度檔案時需要此項。</translation>
    </message>
    <message>
      <source>When the graphics card runs out of memory in the middle of a model, a separation or an ensemble doesn't end in an error. UVR works through these steps on its own:
- It lowers the batch size (how many pieces of the song the model works on at once) and runs the model again. The result is the same.
- If that isn't enough, it asks before it lowers the segment size (the length of each piece) or changes how Demucs splits the song, because that changes the result a little. Answering No stops the run.
- If nothing smaller is left, it runs the model again on the processor (CPU). That's slower, but the run finishes.
- The console reports each step.
To keep your runs on the graphics card, where they are faster:
1. Close other programs that use the graphics card.
2. Choose the Conservative Memory profile on the General page.
3. If that isn't enough, choose the Custom profile and lower the Segment Size (MDX-Net, Roformer and MDX23C), the Segment (Demucs) or the Window Size (VR).
Please Note:
- If you answered No, the message that follows has a Retry on CPU button.
- The Audio Tools don't have all of these steps. If a tool stops because the card is full, follow the steps above, or turn GPU Conversion off in Run Options. The processor (CPU) is slower, but it doesn't have this limit.</source>
      <translation>分離或整合時視訊記憶體不足，UVR 會嘗試降低記憶體佔用或改用 CPU。</translation>
    </message>
    <message>
      <source>When this is on, UVR asks you to confirm before it stops a run, so a slip of the mouse doesn't end a long batch. Turn it off if you stop runs on purpose and don't want the extra click.</source>
      <translation>開啟後，停止任務前需要確認，避免誤點中斷批處理。</translation>
    </message>
    <message>
      <source>When this is on, the name of the saved ensemble you loaded is added to each output file name, with spaces written as underscores.
- If no saved ensemble is loaded, the word Ensembled is added instead.
- Off by default.</source>
      <translation>將載入的整合方案名稱附加到各輸出檔名。</translation>
    </message>
    <message>
      <source>When you give an ensemble more than one song, it runs model by model, so each model is loaded only once for the whole set of songs. That's faster than loading every model again for every song.
- Each model's stems are kept on disk until it's time to merge them.
- Before starting, UVR estimates how much space those files will need and compares it with the free space on the drive. If they wouldn't fit with room to spare, it runs song by song instead.
- You get exactly the same files either way.
With Verbose Mode on, the console shows which order was used and why.</source>
      <translation>多首歌曲按模型分批處理，每個模型只需載入一次。</translation>
    </message>
    <message>
      <source>When you pick one Demucs stem, this makes the second file by adding the other stems together, instead of taking the chosen stem out of the song. On by default.</source>
      <translation>選擇單條 Demucs 分軌時，通過相加其餘分軌生成第二個檔案。</translation>
    </message>
    <message>
      <source>When you run a separation with the De-mudder on, UVR also keeps the instrumental as the model made it before the De-mudder. In the Finished Results player, the Instrumental gets a De-mudder slider under its volume slider, so you can choose how much of the De-mudder you want.
- 100%: the instrumental with the full De-mudder. This is the file UVR saved, and the slider starts here.
- 0%: the instrumental without the De-mudder, exactly as the model made it.
- In between: the two versions blended. At 60%, for example, you hear 60% of the De-mudder version and 40% of the version without it.
- The change is live. Playback doesn't stop, and your volumes, pans, mutes and solos stay as they are. Double click the slider to go back to 100%.
- Save De-mudder Blend: appears to the left of Export Mix while the slider is below 100%. It saves the instrumental you are hearing as a new file next to the saved one, with the amount in its name, for example (De-mudder 60%). At 0% the name says (No De-mudder). Nothing is replaced.
- Export Mix saves what you hear, so it follows the slider too.
Please Note:
- The De-mudder fills in parts of the music the model left out, but it can also let a little of the vocal back in. The higher the amount, the fuller the instrumental, and the more of the vocal you might hear. Listen for it, especially in quiet parts, and pick the amount that sounds best to you.
- The version without the De-mudder is kept until the next separation or until UVR closes.
- The slider only appears when one model was used in Separation. It doesn't appear for an ensemble (several models combined), with a secondary model, or with a pitch change.</source>
      <translation>啟用去渾濁時，也保留處理前的伴奏用於比較和調整。</translation>
    </message>
    <message>
      <source>Where Models Live</source>
      <translation>模型存放位置</translation>
    </message>
    <message>
      <source>Where the Error Log Is</source>
      <translation>錯誤日誌位置</translation>
    </message>
    <message>
      <source>Where the range ends. Type a time, such as 2:10, or pick one from the list.</source>
      <translation>範圍的結束位置。輸入一個時間，比如 2:10，或者從列表中選擇。</translation>
    </message>
    <message>
      <source>Where the range starts. Type a time, such as 1:23.5, or pick one from the list.</source>
      <translation>範圍的開始位置。輸入一個時間，比如 1:23.5，或者從列表中選擇。</translation>
    </message>
    <message>
      <source>Whether Track B is flipped upside down before it is matched to Track A. Automatic flips it only when that cancels better.</source>
      <translation>決定匹配前是否反轉 B 軌極性。自動模式僅在能改善抵消效果時反轉。</translation>
    </message>
    <message>
      <source>Whether the attacks of notes are kept sharp. On is the default. Works with Faster only.</source>
      <translation>保留清晰的起音。預設開啟，僅適用於快速模式。</translation>
    </message>
    <message>
      <source>Whether this model works on the Pre-process Model's instrumental while Activate Pre-process Model is on. Automatic lets UVR decide from the model's stems.</source>
      <translation>啟用預處理時，決定當前模型是否使用預處理後得到的伴奏。</translation>
    </message>
    <message>
      <source>Which Model Should I Use?</source>
      <translation>該選哪個模型？</translation>
    </message>
    <message>
      <source>Which instruments the MIDI file may hold. All Instruments lets the model write whatever it hears, which is the right choice for most songs.</source>
      <translation>選擇允許寫入 MIDI 的樂器。「所有樂器」會記錄所有識別出的樂器。</translation>
    </message>
    <message>
      <source>While UVR opens, the startup screen shows a bar and a few words about what is being loaded. Turned off, it shows only the logo and the waves. UVR takes the same time to open either way.
Note: You'll see the change the next time UVR opens.</source>
      <translation>UVR 開啟時，啟動畫面會顯示一個進度條，並用幾個字說明正在載入什麼。關閉後，就只顯示標誌和波浪。無論開啟還是關閉，UVR 開啟所需的時間都一樣。
注意：下次開啟 UVR 時，你就會看到變化。</translation>
    </message>
    <message>
      <source>While a job runs, a square Stop button takes the place of Run Options. It asks you to confirm, then stops the run.
- Everything saved so far is kept.
- A file is never left half written. Each result is put in place only once it's complete.
- Stop Button Icon on the General page of the Settings Guide changes how the button looks.</source>
      <translation>任務執行時，一個方形的「停止」按鈕會出現在「執行選項」的位置。它會先請你確認，然後停止執行。
- 已經儲存的內容都會保留。
- 檔案絕不會只寫了一半。每個結果都是在完整寫好之後才放到位的。
- 「設定指南」中「一般」頁面上的「停止按鈕圖示」可以改變這個按鈕的樣子。</translation>
    </message>
    <message>
      <source>Whole Song</source>
      <translation>整首歌曲</translation>
    </message>
    <message>
      <source>Whole Track</source>
      <translation>整條音軌</translation>
    </message>
    <message>
      <source>Whole file</source>
      <translation>整個檔案</translation>
    </message>
    <message>
      <source>Whole song</source>
      <translation>整首歌曲</translation>
    </message>
    <message>
      <source>Wind Inst</source>
      <translation>管樂</translation>
    </message>
    <message>
      <source>Window</source>
      <translation>視窗</translation>
    </message>
    <message>
      <source>Window Size</source>
      <translation>視窗大小</translation>
    </message>
    <message>
      <source>Window Size (VR)</source>
      <translation>視窗大小（VR）</translation>
    </message>
    <message>
      <source>Windows could not start the update (error {code}).</source>
      <translation>Windows 無法啟動更新（錯誤 {code}）。</translation>
    </message>
    <message>
      <source>With Centre Focus on, Rubber Band treats the two channels of a stereo file as a pair. The middle of the mix stays sharper, at a small cost to each side on its own. It also keeps the result sounding right in mono.
- Off: the default.
- On: a clearer centre.
Note: Only Key &amp; Tempo Match and AutoMashup use it. Time Stretch and Change Pitch work on each channel on its own, where it has nothing to do.</source>
      <translation>啟用中央聚焦時，Rubber Band 聯動處理左右聲道，保持中央聲像清晰。</translation>
    </message>
    <message>
      <source>With EQ Matching set to Segmented, the track is split into stretches of this length, and each one gets its own tone correction.
- The range is 2 to 300 seconds. The default is 30.
- Shorter: follows changes in tone more closely.
- Longer: a steadier, more even correction.
If you're unsure, leave it at 30.
Note: It has no effect when EQ Matching is Off or Global.</source>
      <translation>分段均衡匹配會按此長度劃分音軌，分別計算每段的均衡。</translation>
    </message>
    <message>
      <source>With Enable Help Hints ticked on the General page, resting the mouse on a control shows what it does in a sentence or two. This guide has the longer explanation of the same control.
Note: Turning Help Hints off only removes those pop up explanations. The Help Guide is always there.</source>
      <translation>在一般頁啟用幫助提示後，懸停在控制元件上可檢視用途。</translation>
    </message>
    <message>
      <source>With Ensemble Waveforms on, every Spectrum algorithm is swapped for its Waveform form, which works on the raw audio samples directly.
- Faster, and it uses less memory.
- Less precise: it can add distortion where the models disagree.
- FFT Size and Hop Size are disabled while it's on, because they no longer apply.
Off by default. The Manual Ensemble tool shows the same setting in its Ensemble Options menu.</source>
      <translation>啟用波形整合後，各頻譜演算法改用對應的波形演算法，直接比較取樣值。</translation>
    </message>
    <message>
      <source>With GPU Conversion on, the models run on your graphics card. Depending on the version of UVR you installed, that's NVIDIA (CUDA), AMD (ROCm, or DirectML on Windows) or Apple Silicon (MPS).
- No supported card found: the switch is grayed out and the run uses the processor (CPU) instead, which is many times slower.
- More than one card: GPU Device, in the Device and Performance section of the General page, chooses which one is used.
Note: This only changes how long a run takes. The result is meant to sound the same either way.</source>
      <translation>啟用 GPU 加速後，模型會在當前版本支援的顯示卡上執行。</translation>
    </message>
    <message>
      <source>With Match Key on, Track A is shifted by the fewest semitones (half steps, the distance between neighboring keys on a piano) that bring its tonic, the key note, to Track B's. That's at most five up or six down. On by default. The main window calls it Match Key to Track B.
- A pitch shift can't turn major into minor. A major track shifted to the tonic of A minor becomes A major, and the console tells you.
- When one track is major and the other minor, the console also names Track B's relative key (the major or minor key that shares its notes), in case that's the match you want.
- Turn on Preserve Formants to keep voices sounding natural through larger shifts.</source>
      <translation>以最少半音數移動 A 軌音高，使其主音與 B 軌一致。</translation>
    </message>
    <message>
      <source>With Match Tempo on, Track A is made faster or slower until its BPM equals Track B's. The pitch stays the same. On by default. The main window calls it Match Tempo to Track B.
- A large change can alter the feel of a performance.
- When one BPM is near double or half the other, check them before the run, and fix the wrong one with the ½ and ×2 buttons.</source>
      <translation>保持音高，調整 A 軌速度，使其 BPM 與 B 軌一致。</translation>
    </message>
    <message>
      <source>With Preserve source metadata on, every output carries the tags (the song information your music player shows) of the file it was made from.
- Copied: title, artist, album, album artist, genre, date, track and disc numbers, composer and cover art.
- The title says what the file is. "Song Name" becomes "Song Name (Vocals)" for a stem. Tool outputs and exported mixes are marked the same way.
- With two input files, the tags come from the file the output was made from. That's Track A or the target in most cases, and Track B for the aligned track. An ensemble uses the first file.
- MP3 and FLAC hold every tag and the cover art. WAV holds only title, artist, album, date, genre and track.
- Not copied: values that describe the original file's own audio, such as loudness and gain values, encoder details, comments and lyrics.
- Some input formats need FFmpeg installed for their tags and cover art to be read.
On by default.
Note: When a tag can't be written, the file is still complete, and the console tells you.</source>
      <translation>將原曲的標題、藝人和專輯等資訊保留在輸出檔案中。</translation>
    </message>
    <message>
      <source>With Smoothing on, Rubber Band blends each piece of sound into the next a bit more. It can take the edge off a harsh stretch, but it can also blur the attacks.
- Off: the default.
- On: smoother, a little softer.
Note: Finer doesn't use this setting.</source>
      <translation>平滑處理讓相鄰片段過渡更柔和。</translation>
    </message>
    <message>
      <source>With Use Limiter and Normalize Result both off on the Align Inputs page, the result can go above full scale and clip in a fixed point WAV type. Choose a float WAV Type on the General page to keep the peaks.</source>
      <translation>若在輸入對齊頁同時關閉限幅和歸一化，結果可能超過滿刻度並削波。</translation>
    </message>
    <message>
      <source>With several songs, the ensemble works model by model: every song goes through the first model, then every song through the next. That way each model only has to load once.</source>
      <translation>多首歌會先全部通過第一個模型，再一起通過第二個，依次處理。</translation>
    </message>
    <message>
      <source>With the vocal splitter on, this writes two more files:
- Instrumental (With Lead Vocals): the song without the backing vocals.
- Instrumental (With Backing Vocals): the song without the lead vocals. This is the usual karaoke track.
It needs a Vocal Splitter Model chosen and Enable Vocal Split Mode turned on.</source>
      <translation>啟用人聲拆分後再儲存兩版伴奏，一版保留主唱，一版保留和聲。</translation>
    </message>
    <message>
      <source>With this on, UVR tells your screen reader about things that happen away from the control you're on:
- A run started, and on how many files.
- A quarter, half and three quarters of the job are done.
- The run finished and how many files it saved, was stopped, or failed and why.
- A status message in the Settings Guide, such as a saved setting or a finished download.
These announcements never move your focus and never cut off what's being read.
Note: With this off, the screen reader still reads the progress bar's value when you land on it, and the console keeps every message as text.</source>
      <translation>讓螢幕閱讀器播報當前控制元件以外的執行事件和進度。</translation>
    </message>
    <message>
      <source>With this on, the Settings Guide, the Help Guide, the Finished Results, the Input Manager and the dialogs open centered over the main window. They follow it when you drag it, and they always stay on a screen.
- If you move or resize one of them, it keeps its place next to the main window and its size for as long as it's open.
- When you close it and open it again, it's back in the center at its usual size.
- The file pickers of your operating system aren't affected.</source>
      <translation>讓設定指南、幫助指南、結果、輸入管理器及對話方塊相對主視窗居中。</translation>
    </message>
    <message>
      <source>Would you like UVR to keep itself up to date?

When a new version comes out, UVR downloads it in the background and installs it when you close UVR. Nothing changes while you're working, and your settings and models stay as they are.

You can change this any time with Update UVR automatically on the General page of the Settings Guide.</source>
      <translation>要讓 UVR 自動保持最新嗎？

有新版本時，UVR 會在後臺下載，並在你關閉 UVR 時安裝。你工作期間不會有任何變化，你的設定和模型也保持不變。

你隨時可以在「設定指南」的「一般」頁面中，用「自動更新 UVR」更改這個設定。</translation>
    </message>
    <message>
      <source>Would you like to remove {0} from UVR?

If UVR is using it, UVR goes back to English.</source>
      <translation>要從 UVR 中移除 {0} 嗎？

如果 UVR 正在使用它，會變回英文。</translation>
    </message>
    <message>
      <source>Write the mix as you hear it (every gain, pan, mute, solo, the master and the limiter) to a new file. The stems are never changed.</source>
      <translation>按試聽時的增益、聲像、靜音、獨奏、總音量和限幅設定另存混音，原分軌不變。</translation>
    </message>
    <message>
      <source>Writes Track B after alignment, moved into time with Track A and matched to it, named &lt;Track B&gt;_(Aligned). Off by default.
Note: If this and Create Difference Track are both off, there is nothing to write, and the tool tells you.</source>
      <translation>儲存與 A 軌對齊並匹配的 B 軌，命名為 &lt;Track B&gt;_(Aligned)，預設關閉。</translation>
    </message>
    <message>
      <source>Writes the notes of a song or a stem as a MIDI file, &lt;name&gt;_(MIDI).mid, that you can open in a DAW or a notation program. UVR can't download its model for you. Choose it in the model list to see how to get it.</source>
      <translation>把一首歌曲或一個分軌的音符寫成 MIDI 檔案 &lt;name&gt;_(MIDI).mid，你可以在 DAW 或打譜軟體中開啟它。UVR 無法替你下載它的模型。在模型列表中選擇它，就能看到獲取方法。</translation>
    </message>
    <message>
      <source>Writes what is left when the aligned Track B is subtracted from Track A, as &lt;Track A&gt;_(Inverted). With a full song as Track A and its instrumental as Track B, what's left is the vocal.</source>
      <translation>從 A 軌減去已對齊的 B 軌，儲存為 &lt;Track A&gt;_(Inverted)。</translation>
    </message>
    <message>
      <source>Writes {0}.</source>
      <translation>寫入 {0}。</translation>
    </message>
    <message>
      <source>Written:</source>
      <translation>已寫入：</translation>
    </message>
    <message>
      <source>Wrote the open source BS-RoFormer and Mel-Band RoFormer code.</source>
      <translation>編寫了 BS-RoFormer 和 Mel-Band RoFormer 的開原始碼。</translation>
    </message>
    <message>
      <source>X-Minus AI</source>
      <translation>X-Minus AI</translation>
    </message>
    <message>
      <source>X-Minus and UVR Online (uvronline.app) are sister sites, run by a trusted developer. They are independent: they are not run by Anjok07 and are not part of the UVR repository or trademark. UVR Online is the only site outside our own that has permission to use the UVR name. They are listed here as a resource.</source>
      <translation>X-Minus 和 UVR Online (uvronline.app) 是姊妹網站，由一位值得信賴的開發者運營。它們是獨立的：不由 Anjok07 運營，也不屬於 UVR 的程式碼倉庫或商標。在我們自己的網站之外，UVR Online 是唯一獲准使用 UVR 名稱的網站。這裡列出它們，是作為一項資源。</translation>
    </message>
    <message>
      <source>XLANCE Lab</source>
      <translation>XLANCE Lab</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>是</translation>
    </message>
    <message>
      <source>You can find updates, report issues, and give us a shout via our official GitHub.</source>
      <translation>訪問官方 GitHub 檢視更新、反饋問題或聯絡我們。</translation>
    </message>
    <message>
      <source>You can work the whole window from the keyboard. On macOS, use the Command key in place of Ctrl.
Moving around:
- Tab and Shift+Tab: move to the next or the previous control.
- Arrow keys: move inside a box, a list or the workflow selector.
- Space: tick or untick a check box.
- Enter: press the selected button.
- Escape: close a UVR window.
Main actions:
- F1: open the Help Guide at the selected control.
- Ctrl+Return: start processing.
- Ctrl+. (Control and the period key): stop processing, after the usual confirmation.
- Ctrl+O: choose the input files.
- Ctrl+Shift+O: choose the output folder.
- Ctrl+I: open the Input Manager.
- Ctrl+R: open the Finished Results.
- Ctrl+, (Control and the comma key): open the Settings Guide.
- Ctrl+D: open the Download Center.
- Ctrl+1, Ctrl+2 and Ctrl+3: switch to Separation, Ensemble and Audio Tools.
- Ctrl+Shift+A: open or close the Advanced Controls.
- Ctrl+/: open this list.
Inside the other windows:
- Input Manager: Delete removes the selected file. Ctrl+Up and Ctrl+Down move it up or down the list.
- Finished Results: Space plays and pauses. Left and Right move by 5 seconds, or 30 with Shift. Home and End jump to the start or the end.
- A track's waveform (where you set a processing range): Space plays and pauses, I and O set In and Out, and [ and ] move the In point by one second, or the Out point with Shift.
The Help Hints of the main controls name their shortcuts too.</source>
      <translation>macOS 請用 Command 代替 Ctrl。
Tab / Shift+Tab 切換控制元件，方向鍵移動，空格切換勾選，回車確認，Esc 關閉視窗。
F1 開啟當前控制元件幫助，Ctrl+/ 檢視快捷鍵。
Ctrl+Enter 開始，Ctrl+. 停止，Ctrl+O 選擇輸入，Ctrl+Shift+O 選擇輸出。
Ctrl+I 輸入管理，Ctrl+R 檢視結果，Ctrl+, 設定指南，Ctrl+D 下載中心。
Ctrl+1 / 2 / 3 分別切換到分離、整合和音訊工具。Ctrl+Shift+A 切換高階控制。
輸入管理器中用 Delete 移除，Ctrl+↑ / ↓ 調整順序。
結果播放器中空格播放或暫停，左右鍵跳轉 5 秒，按住 Shift 跳轉 30 秒，Home / End 跳到首尾。
波形中用 I / O 標記入點和出點，[ / ] 微調入點一秒，按住 Shift 則微調出點。</translation>
    </message>
    <message>
      <source>You cannot remove inputs during an active process.</source>
      <translation>處理過程中不能移除輸入。</translation>
    </message>
    <message>
      <source>You have the latest version of UVR!</source>
      <translation>UVR 已是最新版本！</translation>
    </message>
    <message>
      <source>Your Advanced Controls are used as they are.</source>
      <translation>沿用當前高階控制設定。</translation>
    </message>
    <message>
      <source>Your First Separation</source>
      <translation>首次分離</translation>
    </message>
    <message>
      <source>Your UVR5 settings are in place.</source>
      <translation>已應用 UVR5 設定。</translation>
    </message>
    <message>
      <source>Your audio never leaves this computer. UVR only goes online to fetch models, model information, the bulletin and updates, and for an anonymous daily count.</source>
      <translation>你的音訊永遠不會離開這臺電腦。UVR 只在獲取模型、模型資訊、公告和更新，以及進行匿名每日計數時才會聯網。</translation>
    </message>
    <message>
      <source>Your computer could not process this audio file at the selected Segment Size.

Please do the following:

1. Lower the Segment Size.
2. Then try again.

If this error persists, please report it on the UVR GitHub page (linked under Resources in the Help Guide) and attach the Error Log.</source>
      <translation>無法以當前分段大小處理此檔案。請減小分段後重試。</translation>
    </message>
    <message>
      <source>Your computer ran out of memory (RAM) while running this model.

Please do the following:

1. Restart UVR.
2. Close any other programs that use a lot of memory.
3. Choose Conservative Memory under Performance Profile, on the General page of the Settings Guide.
4. Then try again.

If it still runs out of memory, choose Custom under Performance Profile and lower the Segment Size (MDX-Net, Roformer and MDX23C), the Segment (Demucs) or the Window Size (VR). For Roformer and MDX23C models, turn off Segment Default on the Roformer &amp; MDX23C page first.

If the error persists, this computer may not have enough memory for this model, or its processor may not be supported.</source>
      <translation>記憶體（RAM）不足。請重啟 UVR，關閉其他高佔用程式，再減小分段或批次大小。</translation>
    </message>
    <message>
      <source>Your contributions at the start of this project were essential to the success of UVR. Thank you!</source>
      <translation>感謝你們在專案初期所作的重要貢獻！</translation>
    </message>
    <message>
      <source>Your first separation, and what each part of the main window does. Rest the mouse on any control to see its Help Hint, a short explanation of what it does. You can turn Help Hints off on the General page of the Settings Guide, which the wrench button opens.</source>
      <translation>瞭解首次分離步驟及主視窗各部分用途。將滑鼠懸停在控制元件上可檢視提示。</translation>
    </message>
    <message>
      <source>Your graphics card (GPU) ran out of memory while running this model.

Please do the following:

1. Close any other programs that use the graphics card.
2. Choose Conservative Memory under Performance Profile, on the General page of the Settings Guide.
3. Then try again.

If it still runs out of memory, choose Custom under Performance Profile and lower the Segment Size (MDX-Net, Roformer and MDX23C), the Segment (Demucs) or the Window Size (VR). For Roformer and MDX23C models, turn off Segment Default on the Roformer &amp; MDX23C page first.

If the error persists, turn off GPU Conversion in Run Options. Processing on the CPU is slower, but it is not limited by the graphics card's memory.</source>
      <translation>視訊記憶體不足。請關閉其他佔用視訊記憶體的程式，減小分段或批次大小，或使用 CPU。</translation>
    </message>
    <message>
      <source>Your graphics card or its driver stopped responding during this run. This is a problem between the driver, the card and your system. It was not caused by your audio file.

Please Note: UVR will not use the GPU again until you restart it. Until then, every run uses the CPU.

Please do the following:

1. Update or reinstall your graphics driver.
2. Close any other programs that use the graphics card.
3. Choose Conservative Memory under Performance Profile, on the General page of the Settings Guide.
4. Restart UVR, then try again.

If it happens again, please include the files in UVR's log folder with your report. Open Log Folder on the Error Log page takes you there.</source>
      <translation>顯示卡或驅動停止響應。請嘗試 GPU 安全模式或改用 CPU。</translation>
    </message>
    <message>
      <source>Your input, to compare with the result. It starts muted. Hold Alt or Ctrl and click S to hear it alone.</source>
      <translation>用於對比的原始輸入，預設靜音。按住 Alt 或 Ctrl 點選 S 可單獨試聽。</translation>
    </message>
    <message>
      <source>Your logs are saved! Send this file when you report a problem:

{0}</source>
      <translation>已儲存日誌！反饋問題時請附上檔案 {0}</translation>
    </message>
    <message>
      <source>Your name or Hugging Face user name: </source>
      <translation>姓名或 Hugging Face 使用者名稱： </translation>
    </message>
    <message>
      <source>Your output format goes back to WAV. The theme, language, text size, accessibility options and Use Input Folder stay as they are.</source>
      <translation>輸出格式恢復為 WAV。保留主題、語言、文字大小、輔助功能和使用輸入資料夾設定。</translation>
    </message>
    <message>
      <source>Your own batch sizes are used ({0}).</source>
      <translation>使用自訂批次大小（{0}）。</translation>
    </message>
    <message>
      <source>Your own name for the model, shown wherever UVR lists it. The file keeps its name, and everything that refers to the model follows the new name.</source>
      <translation>此別名用於 UVR 中的所有模型列表，檔名及其引用不變。</translation>
    </message>
    <message>
      <source>Your own name for this model</source>
      <translation>為此模型設定的別名</translation>
    </message>
    <message>
      <source>Your screen reader tells you when a run starts, reaches each quarter, finishes, stops or fails, and reads the Settings Guide's status messages. When off, it still reads the progress bar.</source>
      <translation>螢幕閱讀器會播報開始、每四分之一進度、完成、停止和失敗等事件。</translation>
    </message>
    <message>
      <source>Your uvr.json is written and checked.</source>
      <translation>uvr.json 已寫入並通過檢查。</translation>
    </message>
    <message>
      <source>Your version of Windows ({release}) is too old for UVR to use your graphics card.

UVR still works, but it runs on your processor (CPU), which is slower.

To use your graphics card, update to Windows 10 version 2004 or newer, or to Windows 11. UVR looks for your card again every time you open it.</source>
      <translation>你的 Windows 版本（{release}）太舊，UVR 無法使用你的顯示卡。

UVR 仍然可以使用，只是會在處理器（CPU）上執行，速度較慢。

要使用顯示卡，請更新到 Windows 10 版本 2004 或更新版本，或者 Windows 11。UVR 每次開啟時都會重新查詢你的顯示卡。</translation>
    </message>
    <message>
      <source>ZFTurbo</source>
      <translation>ZFTurbo</translation>
    </message>
    <message>
      <source>Zip files (*.zip)</source>
      <translation>ZIP 檔案 (*.zip)</translation>
    </message>
    <message>
      <source>Zoom In</source>
      <translation>放大</translation>
    </message>
    <message>
      <source>Zoom Out</source>
      <translation>縮小</translation>
    </message>
    <message>
      <source>Zoom in on the range (+, or {0} and the mouse wheel)</source>
      <translation>放大範圍（+，或 {0} 加滑鼠滾輪）</translation>
    </message>
    <message>
      <source>Zoom out (-, or {0} and the mouse wheel)</source>
      <translation>縮小（-，或 {0} 加滑鼠滾輪）</translation>
    </message>
    <message>
      <source>_pitch_shifted</source>
      <translation>_pitch_shifted</translation>
    </message>
    <message>
      <source>_time_stretched</source>
      <translation>_time_stretched</translation>
    </message>
    <message>
      <source>a compatible yaml beside it</source>
      <translation>同目錄的相容 YAML</translation>
    </message>
    <message>
      <source>a different key</source>
      <translation>不同調性</translation>
    </message>
    <message>
      <source>a download from the internet may not be sent to this computer</source>
      <translation>不允許將網路下載重定向到本機</translation>
    </message>
    <message>
      <source>a file without an extension</source>
      <translation>無副檔名檔案</translation>
    </message>
    <message>
      <source>a key that fits</source>
      <translation>調性匹配</translation>
    </message>
    <message>
      <source>a key that fits after a small shift</source>
      <translation>小幅移調後匹配</translation>
    </message>
    <message>
      <source>a loose fit</source>
      <translation>匹配較弱</translation>
    </message>
    <message>
      <source>aname</source>
      <translation>aname</translation>
    </message>
    <message>
      <source>and {0} more</source>
      <translation>還有另外 {0} 個</translation>
    </message>
    <message>
      <source>and {count} more</source>
      <translation>另有 {count} 項</translation>
    </message>
    <message>
      <source>anvuew</source>
      <translation>anvuew</translation>
    </message>
    <message>
      <source>are the same.</source>
      <translation>相同。</translation>
    </message>
    <message>
      <source>author</source>
      <translation>作者</translation>
    </message>
    <message>
      <source>bass from {name}</source>
      <translation>{name} 的貝斯</translation>
    </message>
    <message>
      <source>batch size {mdx_batch_size}</source>
      <translation>批次大小 {mdx_batch_size}</translation>
    </message>
    <message>
      <source>batching on Apple Silicon is not measured yet</source>
      <translation>尚未測量 Apple 晶片的批處理效能</translation>
    </message>
    <message>
      <source>batching on DirectML is not measured</source>
      <translation>尚未測量 DirectML 的批處理效能</translation>
    </message>
    <message>
      <source>batching on this backend is not measured</source>
      <translation>尚未測量當前後端的批處理效能</translation>
    </message>
    <message>
      <source>by {0}</source>
      <translation>作者 {0}</translation>
    </message>
    <message>
      <source>cancellation {cancellation_depth_db:.1f} dB</source>
      <translation>抵消 {cancellation_depth_db:.1f} dB</translation>
    </message>
    <message>
      <source>close in tempo</source>
      <translation>速度接近</translation>
    </message>
    <message>
      <source>close in tempo at half or double time</source>
      <translation>半速或倍速後速度接近</translation>
    </message>
    <message>
      <source>complex</source>
      <translation>複數</translation>
    </message>
    <message>
      <source>confidence {confidence:.0f}%</source>
      <translation>置信度 {confidence:.0f}%</translation>
    </message>
    <message>
      <source>downloads from {host} are not accepted</source>
      <translation>不接受來自 {host} 的下載</translation>
    </message>
    <message>
      <source>drift {drift_ppm:+.1f} ppm</source>
      <translation>漂移 {drift_ppm:+.1f} ppm</translation>
    </message>
    <message>
      <source>drums from {name}</source>
      <translation>{name} 的鼓聲</translation>
    </message>
    <message>
      <source>drypaint</source>
      <translation>drypaint</translation>
    </message>
    <message>
      <source>early</source>
      <translation>提前</translation>
    </message>
    <message>
      <source>far in tempo</source>
      <translation>速度差異大</translation>
    </message>
    <message>
      <source>faster</source>
      <translation>加速</translation>
    </message>
    <message>
      <source>file not found</source>
      <translation>找不到檔案</translation>
    </message>
    <message>
      <source>fits fairly</source>
      <translation>較匹配</translation>
    </message>
    <message>
      <source>fits well</source>
      <translation>匹配良好</translation>
    </message>
    <message>
      <source>gilliaan</source>
      <translation>gilliaan</translation>
    </message>
    <message>
      <source>hard echo suspected ({echo_level:.2f} at {echo_lag:+.1f} ms): the timing correction may have missed, try a wider local range or another mode</source>
      <translation>疑似強回聲（強度 {echo_level:.2f}，延遲 {echo_lag:+.1f} 毫秒）。時間校正可能偏離，請擴大搜索範圍。</translation>
    </message>
    <message>
      <source>https://github.com/ZFTurbo/Music-Source-Separation-Training</source>
      <translation>https://github.com/ZFTurbo/Music-Source-Separation-Training</translation>
    </message>
    <message>
      <source>https://huggingface.co/Cyru5/MedleyVox</source>
      <translation>https://huggingface.co/Cyru5/MedleyVox</translation>
    </message>
    <message>
      <source>https://huggingface.co/GaboxR67/MelBandRoformers</source>
      <translation>https://huggingface.co/GaboxR67/MelBandRoformers</translation>
    </message>
    <message>
      <source>https://huggingface.co/GiantAILab/YingMusic-SVC</source>
      <translation>https://huggingface.co/GiantAILab/YingMusic-SVC</translation>
    </message>
    <message>
      <source>https://huggingface.co/KimberleyJSN/melbandroformer</source>
      <translation>https://huggingface.co/KimberleyJSN/melbandroformer</translation>
    </message>
    <message>
      <source>https://huggingface.co/Lambda001/BandSplitPolarFormers</source>
      <translation>https://huggingface.co/Lambda001/BandSplitPolarFormers</translation>
    </message>
    <message>
      <source>https://huggingface.co/anvuew</source>
      <translation>https://huggingface.co/anvuew</translation>
    </message>
    <message>
      <source>https://huggingface.co/chenxie95/xlance-msr-ckpt</source>
      <translation>https://huggingface.co/chenxie95/xlance-msr-ckpt</translation>
    </message>
    <message>
      <source>https://huggingface.co/gilliaan/Stereoize-Models</source>
      <translation>https://huggingface.co/gilliaan/Stereoize-Models</translation>
    </message>
    <message>
      <source>https://huggingface.co/pcunwa</source>
      <translation>https://huggingface.co/pcunwa</translation>
    </message>
    <message>
      <source>https://huggingface.co/pitbulldale305/pitbull_UniverSR_EDM_epoch206</source>
      <translation>https://huggingface.co/pitbulldale305/pitbull_UniverSR_EDM_epoch206</translation>
    </message>
    <message>
      <source>in phase</source>
      <translation>同相</translation>
    </message>
    <message>
      <source>inverted</source>
      <translation>反相</translation>
    </message>
    <message>
      <source>is missing or corrupted.</source>
      <translation>缺失或已損壞。</translation>
    </message>
    <message>
      <source>it is not a web address</source>
      <translation>不是網址</translation>
    </message>
    <message>
      <source>jarredou</source>
      <translation>jarredou</translation>
    </message>
    <message>
      <source>key {0}%</source>
      <translation>調性 {0}%</translation>
    </message>
    <message>
      <source>known</source>
      <translation>已識別</translation>
    </message>
    <message>
      <source>large</source>
      <translation>大</translation>
    </message>
    <message>
      <source>late</source>
      <translation>滯後</translation>
    </message>
    <message>
      <source>license</source>
      <translation>許可證</translation>
    </message>
    <message>
      <source>magnitude</source>
      <translation>幅度</translation>
    </message>
    <message>
      <source>major</source>
      <translation>大調</translation>
    </message>
    <message>
      <source>medium</source>
      <translation>中</translation>
    </message>
    <message>
      <source>minor</source>
      <translation>小調</translation>
    </message>
    <message>
      <source>missing</source>
      <translation>缺失</translation>
    </message>
    <message>
      <source>model default segment</source>
      <translation>模型預設分段</translation>
    </message>
    <message>
      <source>model name</source>
      <translation>模型名稱</translation>
    </message>
    <message>
      <source>named like the model</source>
      <translation>與模型同名</translation>
    </message>
    <message>
      <source>needs setup</source>
      <translation>需要設定</translation>
    </message>
    <message>
      <source>no analysis</source>
      <translation>無分析結果</translation>
    </message>
    <message>
      <source>no pitch shift (the tonic of {key_from} already matches {key_to})</source>
      <translation>無需移調（{key_from} 的主音已與 {key_to} 匹配）</translation>
    </message>
    <message>
      <source>no pitch shift ({key_from} already matches {key_to})</source>
      <translation>無需移調（{key_from} 已與 {key_to} 匹配）</translation>
    </message>
    <message>
      <source>no scheme</source>
      <translation>缺少協議</translation>
    </message>
    <message>
      <source>no shift reaches it.</source>
      <translation>無法通過移調達到目標。</translation>
    </message>
    <message>
      <source>not analyzed</source>
      <translation>未分析</translation>
    </message>
    <message>
      <source>not enough free space in the temporary folder ({0} MB needed, {1} MB free)</source>
      <translation>臨時資料夾空間不足（需要 {0} MB，可用 {1} MB）</translation>
    </message>
    <message>
      <source>not enough memory</source>
      <translation>記憶體不足</translation>
    </message>
    <message>
      <source>not in use, processing on the CPU</source>
      <translation>未使用，正在用 CPU 處理</translation>
    </message>
    <message>
      <source>nothing to change</source>
      <translation>無需更改</translation>
    </message>
    <message>
      <source>off</source>
      <translation>關</translation>
    </message>
    <message>
      <source>on</source>
      <translation>開</translation>
    </message>
    <message>
      <source>other parts from {name}</source>
      <translation>{name} 的其他聲部</translation>
    </message>
    <message>
      <source>parts of {name}</source>
      <translation>{name} 的片段</translation>
    </message>
    <message>
      <source>pitbulldale305</source>
      <translation>pitbulldale305</translation>
    </message>
    <message>
      <source>plain http is not secure</source>
      <translation>明文 HTTP 不安全</translation>
    </message>
    <message>
      <source>polarity inverted</source>
      <translation>極性已反轉</translation>
    </message>
    <message>
      <source>poor match</source>
      <translation>匹配度低</translation>
    </message>
    <message>
      <source>poor match: confidence {confidence:.0f}% is under the {min_confidence:.0f}% threshold, the tracks may not be the same recording</source>
      <translation>匹配度低：置信度 {confidence:.0f}% 低於閾值 {min_confidence:.0f}%，兩軌可能來自不同錄音</translation>
    </message>
    <message>
      <source>segment size {mdx_segment_size}</source>
      <translation>分段大小 {mdx_segment_size}</translation>
    </message>
    <message>
      <source>segment {segment} seconds</source>
      <translation>分段長度 {segment} 秒</translation>
    </message>
    <message>
      <source>shifts off</source>
      <translation>位移已關閉</translation>
    </message>
    <message>
      <source>shorter than 3 seconds</source>
      <translation>短於 3 秒</translation>
    </message>
    <message>
      <source>slower</source>
      <translation>減速</translation>
    </message>
    <message>
      <source>small</source>
      <translation>小</translation>
    </message>
    <message>
      <source>so far</source>
      <translation>截至目前</translation>
    </message>
    <message>
      <source>split mode on</source>
      <translation>分段模式已開啟</translation>
    </message>
    <message>
      <source>tempo unchanged ({tempo_from:g} BPM)</source>
      <translation>速度不變（{tempo_from:g} BPM）</translation>
    </message>
    <message>
      <source>tempo {0}%</source>
      <translation>速度 {0}%</translation>
    </message>
    <message>
      <source>the address cannot be read</source>
      <translation>無法讀取地址</translation>
    </message>
    <message>
      <source>the address carries a user name or password</source>
      <translation>地址包含使用者名稱或密碼</translation>
    </message>
    <message>
      <source>the address holds a backslash</source>
      <translation>地址包含反斜槓</translation>
    </message>
    <message>
      <source>the address uses an unusual port</source>
      <translation>地址使用非一般埠</translation>
    </message>
    <message>
      <source>the address's host is not plain letters and digits</source>
      <translation>主機名含非一般字元</translation>
    </message>
    <message>
      <source>the aligned Track B</source>
      <translation>已對齊的 B 軌</translation>
    </message>
    <message>
      <source>the difference track</source>
      <translation>差值軌</translation>
    </message>
    <message>
      <source>the file can't be a {said} model</source>
      <translation>檔案不可能是 {said} 模型</translation>
    </message>
    <message>
      <source>the file is a {found} model, the card says {said}</source>
      <translation>檔案是 {found} 模型，模型卡卻標為 {said}</translation>
    </message>
    <message>
      <source>the graphics card could not run the model</source>
      <translation>顯示卡無法執行模型</translation>
    </message>
    <message>
      <source>the graphics card gave different results than the CPU</source>
      <translation>顯示卡和 CPU 的結果不同</translation>
    </message>
    <message>
      <source>the graphics card gave results that are not numbers</source>
      <translation>顯示卡輸出了非數值結果</translation>
    </message>
    <message>
      <source>the instrumental of {name}</source>
      <translation>{name} 的伴奏</translation>
    </message>
    <message>
      <source>the matched track still correlates negatively with Track A</source>
      <translation>匹配後的音軌仍與 A 軌負相關</translation>
    </message>
    <message>
      <source>the mix cannot be written over one of its own stems</source>
      <translation>不能用混音覆蓋自身的分軌</translation>
    </message>
    <message>
      <source>the model needs a config and the card lists none</source>
      <translation>模型需要配置，但模型卡未列出</translation>
    </message>
    <message>
      <source>the new key could not be written to the temporary folder</source>
      <translation>無法將變調結果寫入臨時資料夾</translation>
    </message>
    <message>
      <source>the one compatible yaml beside it</source>
      <translation>同目錄唯一相容的 YAML</translation>
    </message>
    <message>
      <source>the same key</source>
      <translation>調性相同</translation>
    </message>
    <message>
      <source>the same tempo</source>
      <translation>速度相同</translation>
    </message>
    <message>
      <source>the tracks do match around the offset but fall out of time along the track: a mode with drift correction and local timing (Standard, Precise) should help</source>
      <translation>偏移點附近匹配，但隨後逐漸錯位。請嘗試帶漂移和區域性時間校正的模式。</translation>
    </message>
    <message>
      <source>the version without the De-mudder is no longer available</source>
      <translation>未去渾濁的版本已不可用</translation>
    </message>
    <message>
      <source>this stem file is missing or cannot be read: {0}</source>
      <translation>分軌檔案缺失或無法讀取：{0}</translation>
    </message>
    <message>
      <source>unwa</source>
      <translation>unwa</translation>
    </message>
    <message>
      <source>viperx</source>
      <translation>viperx</translation>
    </message>
    <message>
      <source>vocals from {name}</source>
      <translation>{name} 的人聲</translation>
    </message>
    <message>
      <source>wesleyr36</source>
      <translation>wesleyr36</translation>
    </message>
    <message>
      <source>{0} (detected)</source>
      <translation>{0}（已檢測）</translation>
    </message>
    <message>
      <source>{0} (installed)</source>
      <translation>{0}（已安裝）</translation>
    </message>
    <message>
      <source>{0} (silent)</source>
      <translation>{0}（靜音）</translation>
    </message>
    <message>
      <source>{0} ({1} not shown by the filter)</source>
      <translation>{0}（篩選隱藏了 {1} 項）</translation>
    </message>
    <message>
      <source>{0} ({1} selected)</source>
      <translation>{0}（已選 {1} 項）</translation>
    </message>
    <message>
      <source>{0} + {1}</source>
      <translation>{0} + {1}</translation>
    </message>
    <message>
      <source>{0} De-mudder amount</source>
      <translation>{0} 去渾濁強度</translation>
    </message>
    <message>
      <source>{0} GB RAM</source>
      <translation>{0} GB 記憶體</translation>
    </message>
    <message>
      <source>{0} GB VRAM</source>
      <translation>{0} GB 視訊記憶體</translation>
    </message>
    <message>
      <source>{0} GB unified memory</source>
      <translation>{0} GB 統一記憶體</translation>
    </message>
    <message>
      <source>{0} Only</source>
      <translation>僅{0}</translation>
    </message>
    <message>
      <source>{0} and co-authors</source>
      <translation>{0} 等</translation>
    </message>
    <message>
      <source>{0} could not run this model. Defaulting to CPU.</source>
      <translation>{0} 無法執行此模型，改用 CPU。</translation>
    </message>
    <message>
      <source>{0} couldn't be deleted, so it's still installed. It may be open in another program, or its folder may be read only.</source>
      <translation>{0} 無法刪除，所以仍然處於安裝狀態。它可能正在另一個程式中開啟，或者它所在的資料夾是隻讀的。</translation>
    </message>
    <message>
      <source>{0} couldn't be moved to the {1}, so it's still installed. It may be open in another program, its folder may be read only, or its drive may have no {1}, like a USB stick or a network drive.</source>
      <translation>{0} 無法移到{1}，所以仍然處於安裝狀態。它可能正在另一個程式中開啟，它所在的資料夾可能是隻讀的，或者它所在的磁碟可能沒有{1}，比如 U 盤或網路驅動器。</translation>
    </message>
    <message>
      <source>{0} dB</source>
      <translation>{0} dB</translation>
    </message>
    <message>
      <source>{0} dropped file(s) were left out. They aren't audio or video files.</source>
      <translation>已忽略 {0} 個非音影片檔案。</translation>
    </message>
    <message>
      <source>{0} export is not available here</source>
      <translation>此處不支援匯出 {0}</translation>
    </message>
    <message>
      <source>{0} file(s)</source>
      <translation>{0} 個檔案</translation>
    </message>
    <message>
      <source>{0} file(s) could not be brought over: {1}</source>
      <translation>有 {0} 個檔案未能遷移：{1}</translation>
    </message>
    <message>
      <source>{0} file(s) installed in {1}. Refreshing model data...</source>
      <translation>已安裝 {0} 個檔案至 {1}。正在重新整理模型資料…</translation>
    </message>
    <message>
      <source>{0} files</source>
      <translation>{0} 個檔案</translation>
    </message>
    <message>
      <source>{0} files selected  ({1}, ...)</source>
      <translation>已選擇 {0} 個檔案（{1} 等）</translation>
    </message>
    <message>
      <source>{0} input file(s) no longer exist and were removed from the list: {1}</source>
      <translation>已從列表移除 {0} 個不存在的輸入檔案：{1}</translation>
    </message>
    <message>
      <source>{0} is an independent site. It is not run by UVR or Anjok07, and it is not part of the UVR brand or trademark. It is listed here only as a resource.</source>
      <translation>{0} 是一個獨立的網站。它不由 UVR 或 Anjok07 運營，也不屬於 UVR 的品牌或商標。這裡列出它，只是作為一項資源。</translation>
    </message>
    <message>
      <source>{0} is installed. Would you like to switch to it now?</source>
      <translation>{0} 已安裝。要現在切換嗎？</translation>
    </message>
    <message>
      <source>{0} is on a drive with no {1}, like a USB stick or a network drive.</source>
      <translation>{0} 位於沒有{1}的磁碟上，比如 U 盤或網路驅動器。</translation>
    </message>
    <message>
      <source>{0} is the main track</source>
      <translation>{0} 是主軌</translation>
    </message>
    <message>
      <source>{0} kind of track</source>
      <translation>{0} 音軌型別</translation>
    </message>
    <message>
      <source>{0} left</source>
      <translation>剩餘 {0}</translation>
    </message>
    <message>
      <source>{0} level</source>
      <translation>{0} 電平</translation>
    </message>
    <message>
      <source>{0} matching entries for "{1}"</source>
      <translation>找到 {0} 條與「{1}」匹配的結果</translation>
    </message>
    <message>
      <source>{0} model file(s) brought over.</source>
      <translation>已遷移 {0} 個模型檔案。</translation>
    </message>
    <message>
      <source>{0} models installed.</source>
      <translation>已安裝 {0} 個模型。</translation>
    </message>
    <message>
      <source>{0} models keep their own names.</source>
      <translation>{0} 個模型保留原名。</translation>
    </message>
    <message>
      <source>{0} models selected, {1}.</source>
      <translation>已選擇 {0} 個模型，{1}。</translation>
    </message>
    <message>
      <source>{0} models selected.</source>
      <translation>已選擇 {0} 個模型。</translation>
    </message>
    <message>
      <source>{0} of them are also kept elsewhere on this drive, for example by UVR5, so those copies stay.</source>
      <translation>其中 {0} 個的檔案在這個磁碟的其他地方也有一份（比如 UVR5 裡），所以那些副本會保留。</translation>
    </message>
    <message>
      <source>{0} of them are hidden by your search.</source>
      <translation>其中 {0} 個被你的搜尋隱藏了。</translation>
    </message>
    <message>
      <source>{0} of them are on a drive with no {1}, like a USB stick or a network drive, so UVR asks again before deleting them for good.</source>
      <translation>其中 {0} 個位於沒有{1}的磁碟上（比如 U 盤或網路驅動器），所以 UVR 會再問一次，然後才會永久刪除它們。</translation>
    </message>
    <message>
      <source>{0} of {1}</source>
      <translation>{0}，共 {1}</translation>
    </message>
    <message>
      <source>{0} of {1} already in AutoMashup</source>
      <translation>已有 {0} 項在自動混搭中，共 {1} 項</translation>
    </message>
    <message>
      <source>{0} of {1} stems</source>
      <translation>已選 {0} 條，共 {1} 條分軌</translation>
    </message>
    <message>
      <source>{0} pair(s) ready.</source>
      <translation>{0} 對已就緒。</translation>
    </message>
    <message>
      <source>{0} pairs queued</source>
      <translation>{0} 對已排隊</translation>
    </message>
    <message>
      <source>{0} pan</source>
      <translation>{0} 聲像</translation>
    </message>
    <message>
      <source>{0} passes per file</source>
      <translation>每個檔案處理 {0} 遍</translation>
    </message>
    <message>
      <source>{0} percent done</source>
      <translation>已完成 {0}%</translation>
    </message>
    <message>
      <source>{0} saved setting(s) and ensemble(s) brought over.</source>
      <translation>已遷移 {0} 個預設和整合方案。</translation>
    </message>
    <message>
      <source>{0} semitones</source>
      <translation>{0} 個半音</translation>
    </message>
    <message>
      <source>{0} settings reset to default.</source>
      <translation>已將 {0} 設定恢復為預設值。</translation>
    </message>
    <message>
      <source>{0} song(s) ready, {1} will be skipped for missing files:</source>
      <translation>{0} 首歌已就緒，另有 {1} 首因缺少檔案將跳過：</translation>
    </message>
    <message>
      <source>{0} song(s) ready.</source>
      <translation>{0} 首歌已就緒。</translation>
    </message>
    <message>
      <source>{0} stems</source>
      <translation>{0} 條分軌</translation>
    </message>
    <message>
      <source>{0} to {1}</source>
      <translation>{0} 至 {1}</translation>
    </message>
    <message>
      <source>{0} volume</source>
      <translation>{0} 音量</translation>
    </message>
    <message>
      <source>{0} waveform</source>
      <translation>{0} 波形</translation>
    </message>
    <message>
      <source>{0} with a range</source>
      <translation>{0} 已指定範圍</translation>
    </message>
    <message>
      <source>{0}, Sample {1}s</source>
      <translation>{0}，試聽 {1} 秒</translation>
    </message>
    <message>
      <source>{0}: {1}</source>
      <translation>{0}：{1}</translation>
    </message>
    <message>
      <source>{0}Downloading {1}...</source>
      <translation>{0}正在下載 {1}…</translation>
    </message>
    <message>
      <source>{base_text}{track} range: {start} to {end} of "{name}"{new_line}</source>
      <translation>{base_text}{track} 範圍：{start} 至 {end}，檔案「{name}」{new_line}</translation>
    </message>
    <message>
      <source>{bpm:.1f} BPM (tempo {confidence:.0f}%)</source>
      <translation>{bpm:.1f} BPM（速度置信度 {confidence:.0f}%）</translation>
    </message>
    <message>
      <source>{bpm:g} BPM</source>
      <translation>{bpm:g} BPM</translation>
    </message>
    <message>
      <source>{bpm:g} BPM (tempo {tempo_confidence:.0f}%)</source>
      <translation>{bpm:g} BPM（速度置信度 {tempo_confidence:.0f}%）</translation>
    </message>
    <message>
      <source>{change} for {model_basename}</source>
      <translation>{model_basename} 使用 {change}</translation>
    </message>
    <message>
      <source>{count} already in the list.</source>
      <translation>{count} 項已在列表中。</translation>
    </message>
    <message>
      <source>{count} files</source>
      <translation>{count} 個檔案</translation>
    </message>
    <message>
      <source>{count} parts placed in the main track.</source>
      <translation>已向主軌加入 {count} 個片段。</translation>
    </message>
    <message>
      <source>{count} parts: {names}.</source>
      <translation>{count} 個聲部：{names}。</translation>
    </message>
    <message>
      <source>{count} selected, {total} with the songs already in AutoMashup (2 to 8 works best)</source>
      <translation>已選 {count} 項，含自動混搭中已有歌曲共 {total} 項（建議 2 至 8 項）</translation>
    </message>
    <message>
      <source>{count} selected, {total} with the songs already in AutoMashup (2 to 8 works best, more takes longer)</source>
      <translation>已選 {count} 項，合計 {total} 項（建議 2 至 8 項，更多會增加耗時）</translation>
    </message>
    <message>
      <source>{count} song(s) skipped for missing files.
</source>
      <translation>因檔案缺失跳過 {count} 首歌。
</translation>
    </message>
    <message>
      <source>{count} stems added.</source>
      <translation>已新增 {count} 條分軌。</translation>
    </message>
    <message>
      <source>{count} stems are no longer where UVR saved them, so they were left out. Run the separation again to make them.</source>
      <translation>原位置找不到 {count} 條分軌，已跳過。請重新分離以生成檔案。</translation>
    </message>
    <message>
      <source>{count} stems of one song selected. A remix needs a second song: select it here or add it in AutoMashup.</source>
      <translation>已選同一首歌的 {count} 條分軌。混音還需要另一首歌，可在此選擇或稍後新增。</translation>
    </message>
    <message>
      <source>{count} stems selected (2 to 8 works best)</source>
      <translation>已選 {count} 條分軌（建議 2 至 8 條）</translation>
    </message>
    <message>
      <source>{count} stems selected (2 to 8 works best, more takes longer)</source>
      <translation>已選 {count} 條分軌（建議 2 至 8 條，更多會增加耗時）</translation>
    </message>
    <message>
      <source>{done} MB of {total} MB</source>
      <translation>{done} MB / {total} MB</translation>
    </message>
    <message>
      <source>{failed} song(s) skipped because they could not be merged.
</source>
      <translation>有 {failed} 首歌無法合併，已跳過。
</translation>
    </message>
    <message>
      <source>{folder} ({count} files)</source>
      <translation>{folder}（{count} 個檔案）</translation>
    </message>
    <message>
      <source>{found}. The beats do not run at {bpm:.1f} BPM.</source>
      <translation>{found}。節拍與 {bpm:.1f} BPM 不符。</translation>
    </message>
    <message>
      <source>{host} answered with HTTP {code} ({reason}) while downloading {name}</source>
      <translation>{host} 返回 HTTP {code}（{reason}），下載檔案為 {name}</translation>
    </message>
    <message>
      <source>{host} answered with {detail} while downloading {name} (tried {tries} times)</source>
      <translation>{host} 返回 {detail}，下載檔案為 {name}（已嘗試 {tries} 次）</translation>
    </message>
    <message>
      <source>{host} sent the download to an address that is not secure ({new_host}, {scheme}), so UVR did not follow it.</source>
      <translation>{host} 將下載重定向到不安全的地址（{new_host}，{scheme}），已停止。</translation>
    </message>
    <message>
      <source>{host} sent the download to {new_host}, which UVR does not accept ({why}), so UVR did not follow it.</source>
      <translation>{host} 將下載重定向到不被接受的 {new_host}（{why}），已停止。</translation>
    </message>
    <message>
      <source>{key_from} and {key_to} differ in mode. A pitch shift moves the tonic and keeps the mode (Track A stays {mode_a}). Its relative {rel_mode} key, {relative}, shares Track B's notes: {reach}</source>
      <translation>{key_from} 和 {key_to} 的調式不同。移調只改變主音，A 軌仍為{mode_a}。其關係{rel_mode}（{relative}）與 B 軌音符相同。{reach}</translation>
    </message>
    <message>
      <source>{key_name} (key {key_confidence:.0f}%)</source>
      <translation>{key_name}（調性置信度 {key_confidence:.0f}%）</translation>
    </message>
    <message>
      <source>{key}, {bpm:.1f} BPM</source>
      <translation>{key}，{bpm:.1f} BPM</translation>
    </message>
    <message>
      <source>{kind} (from the file name)</source>
      <translation>{kind}（根據檔名）</translation>
    </message>
    <message>
      <source>{label} analyzed: {found}</source>
      <translation>已分析 {label}：{found}</translation>
    </message>
    <message>
      <source>{label} models keep their own names.</source>
      <translation>{label} 模型保留原名。</translation>
    </message>
    <message>
      <source>{label}: missing in {names}</source>
      <translation>{label}：{names} 中缺失</translation>
    </message>
    <message>
      <source>{main} with {others}</source>
      <translation>{main} 與 {others}</translation>
    </message>
    <message>
      <source>{name}
Hash: {model_hash}</source>
      <translation>{name} 雜湊值：{model_hash}</translation>
    </message>
    <message>
      <source>{name} (key {confidence:.0f}%)</source>
      <translation>{name}（調性置信度 {confidence:.0f}%）</translation>
    </message>
    <message>
      <source>{name} (the config this model runs with)</source>
      <translation>{name}（模型執行配置）</translation>
    </message>
    <message>
      <source>{name} (your settings for this model)</source>
      <translation>{name}（自訂模型設定）</translation>
    </message>
    <message>
      <source>{name} (your settings for this model), with {config}</source>
      <translation>{name}（自訂模型設定），配合 {config}</translation>
    </message>
    <message>
      <source>{name} failed verification: {algorithm} checksum {actual} does not match the expected {expected_hex}</source>
      <translation>{name} 驗證失敗：{algorithm} 校驗值 {actual} 與預期的 {expected_hex} 不符</translation>
    </message>
    <message>
      <source>{name} has an unexpected size: expected {expected_size} bytes, the server offers {total} bytes</source>
      <translation>{name} 大小不符：預期 {expected_size} 位元組，伺服器提供 {total} 位元組</translation>
    </message>
    <message>
      <source>{name} has an unexpected size: expected {expected} bytes, got {size} bytes</source>
      <translation>{name} 大小不符：預期 {expected} 位元組，實際 {size} 位元組</translation>
    </message>
    <message>
      <source>{name} has no web address to download from.</source>
      <translation>{name} 沒有可用的下載地址。</translation>
    </message>
    <message>
      <source>{name} is far from the main track in tempo, so it may sound loose.</source>
      <translation>{name} 與主軌速度差異較大，節拍可能不夠緊密。</translation>
    </message>
    <message>
      <source>{name} is larger than UVR accepts for it (more than {limit} bytes).</source>
      <translation>{name} 超過大小限制（大於 {limit} 位元組）。</translation>
    </message>
    <message>
      <source>{name} is larger than UVR accepts for it ({total} bytes, at most {limit}).</source>
      <translation>{name} 過大（{total} 位元組，最多 {limit} 位元組）。</translation>
    </message>
    <message>
      <source>{name} is not a valid model.</source>
      <translation>{name} 不是有效模型。</translation>
    </message>
    <message>
      <source>{name} is not close to the main track's tempo ({bpm:.0f} against {main:.0f} BPM), so AutoMashup stretched it further than usual to make this remix. Songs closer in tempo sound better.</source>
      <translation>{name} 與主軌速度差較大（{bpm:.0f} 對 {main:.0f} BPM），已加大拉伸幅度。選擇速度相近的歌曲效果更好。</translation>
    </message>
    <message>
      <source>{name} is shorter than 3 seconds, too short for AutoMashup to find its beat and key. Please use a longer song.</source>
      <translation>{name} 短於 3 秒，無法檢測節拍和調性。請使用更長的歌曲。</translation>
    </message>
    <message>
      <source>{name} suits best as the main track, so AutoMashup chose it. Click Main on another song to change that.</source>
      <translation>已自動選擇 {name} 作為主軌。可點選其他歌曲的「主軌」按鈕更改。</translation>
    </message>
    <message>
      <source>{name} was left out: it is silent.</source>
      <translation>{name} 為靜音，已跳過。</translation>
    </message>
    <message>
      <source>{name} was left out: its tempo ({bpm:.0f} BPM) is too far from the main track's ({main:.0f} BPM) to stay on the beat. Raise Max Tempo Change in Fine Tuning to use it.</source>
      <translation>{name} 已跳過，速度（{bpm:.0f} BPM）與主軌（{main:.0f} BPM）差異過大，無法同步。</translation>
    </message>
    <message>
      <source>{name} was not found in the model repository</source>
      <translation>模型倉庫中未找到 {name}</translation>
    </message>
    <message>
      <source>{name}, with 1 remix track</source>
      <translation>{name}，含 1 條混音軌</translation>
    </message>
    <message>
      <source>{name}, with no remix tracks yet</source>
      <translation>{name}，暫無混音軌</translation>
    </message>
    <message>
      <source>{name}, with {count} remix tracks</source>
      <translation>{name}，含 {count} 條混音軌</translation>
    </message>
    <message>
      <source>{name}: {message}</source>
      <translation>{name}：{message}</translation>
    </message>
    <message>
      <source>{name}: {tempo}</source>
      <translation>{name}：{tempo}</translation>
    </message>
    <message>
      <source>{name}: {tempo}, {key}</source>
      <translation>{name}：{tempo}，{key}</translation>
    </message>
    <message>
      <source>{parts}: {passes} pass</source>
      <translation>{parts}：處理 {passes} 遍</translation>
    </message>
    <message>
      <source>{parts}: {passes} passes</source>
      <translation>{parts}：處理 {passes} 遍</translation>
    </message>
    <message>
      <source>{role}: {name} ({values})</source>
      <translation>{role}：{name}（{values}）</translation>
    </message>
    <message>
      <source>{sign}{semitones} semitones (tonic {tonic_from} to {tonic_to}, the track stays {mode})</source>
      <translation>{sign}{semitones} 個半音（主音從 {tonic_from} 到 {tonic_to}，保持{mode}）</translation>
    </message>
    <message>
      <source>{sign}{semitones} semitones ({key_from} to {key_to})</source>
      <translation>{sign}{semitones} 個半音（從 {key_from} 到 {key_to}）</translation>
    </message>
    <message>
      <source>{sign}{to_relative} semitones reach it (set the key by hand).</source>
      <translation>移調 {sign}{to_relative} 個半音可達到目標（需手動設定調性）。</translation>
    </message>
    <message>
      <source>{songs} ({fit})</source>
      <translation>{songs}（{fit}）</translation>
    </message>
    <message>
      <source>{sources} sources, {songs} songs, {stages} stage</source>
      <translation>{sources} 個來源，{songs} 首歌曲，{stages} 個階段</translation>
    </message>
    <message>
      <source>{sources} sources, {songs} songs, {stages} stages</source>
      <translation>{sources} 個來源，{songs} 首歌曲，{stages} 個階段</translation>
    </message>
    <message>
      <source>{start} to {end}</source>
      <translation>{start} 至 {end}</translation>
    </message>
    <message>
      <source>{start} to {end}: {name}</source>
      <translation>{start} 至 {end}：{name}</translation>
    </message>
    <message>
      <source>{status}: {name}</source>
      <translation>{status}：{name}</translation>
    </message>
    <message>
      <source>{status}: {name}. {message}</source>
      <translation>{status}：{name}。{message}</translation>
    </message>
    <message>
      <source>{stem} of {song}</source>
      <translation>{song} 的 {stem}</translation>
    </message>
    <message>
      <source>{suffix} is not a model file UVR can install.</source>
      <translation>UVR 無法安裝 {suffix} 型別的模型檔案。</translation>
    </message>
    <message>
      <source>{tempo_from:g} to {tempo_to:g} BPM ({ratio:.2f}x {word})</source>
      <translation>從 {tempo_from:g} 到 {tempo_to:g} BPM（{ratio:.2f} 倍，{word}）</translation>
    </message>
    <message>
      <source>{text}   (installed)</source>
      <translation>{text}（已安裝）</translation>
    </message>
    <message>
      <source>{text} It is not installed.</source>
      <translation>{text} 尚未安裝。</translation>
    </message>
    <message>
      <source>• This application is intended for those running Linux Ubuntu 18.04+.
• Application functionality for systems running other Linux platforms is not guaranteed.
• Application functionality for older or budget systems is not guaranteed.

</source>
      <translation>• 適用於 Ubuntu 18.04 及以上版本。
• 無法保證在其他 Linux 平臺、較舊或低配置裝置上正常執行。

</translation>
    </message>
    <message>
      <source>• This application is intended for those running Windows 10 or higher.
• Application functionality for systems running Windows 7 or lower is not guaranteed.
• Application functionality for Intel Pentium &amp; Celeron systems is not guaranteed.

</source>
      <translation>• 適用於 Windows 10 及以上版本。
• 無法保證在 Windows 7 及更早版本或 Intel 奔騰、賽揚裝置上正常執行。

</translation>
    </message>
    <message>
      <source>• This application is intended for those running macOS Catalina and above.
• Application functionality for systems running macOS Mojave or lower is not guaranteed.
• Application functionality for older or budget Mac systems is not guaranteed.

</source>
      <translation>• 適用於 macOS Catalina 及以上版本。
• 無法保證在 macOS Mojave 及更早版本、較舊或低配置 Mac 上正常執行。

</translation>
    </message>
  </context>
</TS>