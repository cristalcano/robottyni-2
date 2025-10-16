input.onSound(DetectedSound.Loud, function () {
    music.play(music.stringPlayable("C5 B A G F E D C ", 225), music.PlaybackMode.UntilDone)
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Heart)
})
