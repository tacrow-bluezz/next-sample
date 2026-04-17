import fs from "fs";
import path from "path";

interface Props {
  imgName: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}

const EXTENSIONS = ["png", "jpg", "svg", "gif"] as const;
const IMG_BASE = path.join(process.cwd(), "public/assets/img");

const Image = ({
  imgName,
  alt = "サンプル画像",
  width = 60,
  height = 60,
  className = "",
}: Props) => {
  const hasAvif = fs.existsSync(path.join(IMG_BASE, "avif", `${imgName}.avif`));
  const hasWebp = fs.existsSync(path.join(IMG_BASE, "webp", `${imgName}.webp`));
  const ext = EXTENSIONS.find((e) => fs.existsSync(path.join(IMG_BASE, `${imgName}.${e}`))) ?? "png";

  return (
    <picture>
      {hasAvif && <source srcSet={`/assets/img/avif/${imgName}.avif`} type="image/avif" />}
      {hasWebp && <source srcSet={`/assets/img/webp/${imgName}.webp`} type="image/webp" />}
      <img src={`/assets/img/${imgName}.${ext}`}
        alt={alt}
        width={width}
        height={height}
        className={className}
      />
    </picture>
  );
};

export default Image;
