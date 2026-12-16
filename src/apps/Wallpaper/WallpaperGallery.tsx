
import "./WallpaperGallery.css";

type WallpaperGalleryProps = {
  onSelectWallpaper: (path: string) => void;
  selectedWallpaper: string | null;
};

const wallpapers = [
  { id: "wallpaper-7", path: "/wallpapers/1.png" },
  { id: "wallpaper-7", path: "/wallpapers/2.png" },
  { id: "wallpaper-7", path: "/wallpapers/3.png" },
  { id: "wallpaper-7", path: "/wallpapers/4.png" },
  { id: "wallpaper-7", path: "/wallpapers/5.png" },
  { id: "wallpaper-7", path: "/wallpapers/6.png" },
  { id: "wallpaper-7", path: "/wallpapers/7.png" },
  { id: "wallpaper-7", path: "/wallpapers/8.png" },
  { id: "wallpaper-7", path: "/wallpapers/desktop_img.png" },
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
