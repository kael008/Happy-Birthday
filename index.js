  var audioContext = null;
  var isPlaying = false;
  var musicTimer = null;
 
  // Notes for a simple cheerful jingle (frequency in Hz, duration in seconds)
  var tune = [
    { note: 523.25, duration: 0.3 }, // C5
    { note: 523.25, duration: 0.3 }, // C5
    { note: 587.33, duration: 0.4 }, // D5
    { note: 523.25, duration: 0.4 }, // C5
    { note: 698.46, duration: 0.4 }, // F5
    { note: 659.25, duration: 0.8 }, // E5
    { note: 523.25, duration: 0.3 }, // C5
    { note: 523.25, duration: 0.3 }, // C5
    { note: 587.33, duration: 0.4 }, // D5
    { note: 523.25, duration: 0.4 }, // C5
    { note: 783.99, duration: 0.4 }, // G5
    { note: 698.46, duration: 0.8 }  // F5
  ];
 
  function playTune() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
 
    var startTime = audioContext.currentTime;
 
    tune.forEach(function(step) {
      var oscillator = audioContext.createOscillator();
      var gainNode = audioContext.createGain();
 
      oscillator.type = 'sine';
      oscillator.frequency.value = step.note;
 
      gainNode.gain.setValueAtTime(0.15, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + step.duration);
 
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
 
      oscillator.start(startTime);
      oscillator.stop(startTime + step.duration);
 
      startTime += step.duration;
    });
 
    // Loop the tune again after it finishes
    var totalDuration = tune.reduce(function(sum, step) { return sum + step.duration; }, 0);
    musicTimer = setTimeout(function() {
      if (isPlaying) playTune();
    }, totalDuration * 1000);
  }
 
  document.getElementById('musicBtn').addEventListener('click', function() {
    if (!isPlaying) {
      isPlaying = true;
      this.textContent = '🔇 Stop music';
      playTune();
    } else {
      isPlaying = false;
      clearTimeout(musicTimer);
      this.textContent = '🎵 Play music';
    }
  });