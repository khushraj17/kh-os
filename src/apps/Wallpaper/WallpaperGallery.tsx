
import "./WallpaperGallery.css";

type WallpaperGalleryProps = {
  onSelectWallpaper: (path: string) => void;
  selectedWallpaper: string | null;
};

const wallpapers = [
  { id: "wallpaper-1", path: "/wallpapers/wallpaper-1.jpg" },
  { id: "wallpaper-2", path: "/wallpapers/wallpaper-2.jpg" },
  { id: "wallpaper-3", path: "/wallpapers/wallpaper-3.jpg" },
  { id: "wallpaper-4", path: "/wallpapers/wallpaper-4.jpg" },
  { id: "wallpaper-5", path: "/wallpapers/wallpaper-5.jpg" },
  { id: "wallpaper-6", path: "/wallpapers/wallpaper-6.jpg" },

];

function WallpaperGallery({
  onSelectWallpaper,
  selectedWallpaper,
}: WallpaperGalleryProps) {
  return (
    <div className="wallpaper-gallery">
      <div className="wallpaper-gallery-header">
        <span>PERSONALIZE YOUR DESKTOP</span>
        <p>Select a wallpaper for your workspace.</p>
      </div>

      <div className="wallpaper-grid">
        {wallpapers.map((wallpaper) => (
          <button
            key={wallpaper.id}
            className={`wallpaper-option ${
              selectedWallpaper === wallpaper.path ? "active" : ""
            }`}
            onClick={() => onSelectWallpaper(wallpaper.path)}
          >
            <img src={wallpaper.path} alt={wallpaper.id} />
          </button>
        ))}
      </div>

      <div className="wallpaper-gallery-footer">
        KH//OS — WALLPAPER SETTINGS
      </div>
    </div>
  );
}

export default WallpaperGallery;
