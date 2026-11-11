// Sound utility disabled for clean, minimal, distraction-free portfolio experience.

class SoundManager {
  public enabled: boolean = false;
  public toggle(): boolean { return false; }
  public playHover() {}
  public playClick() {}
  public playCapWhoosh() {}
  public playCapDock() {}
  public playChime() {}
}

export const sound = new SoundManager();
