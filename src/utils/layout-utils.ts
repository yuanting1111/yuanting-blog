import { backgroundWallpaper } from "../config";

export type BackgroundImages = {
	desktop: string[];
	mobile: string[];
	isMultiple: boolean;
};

// 将单个值或数组统一为数组
const toArray = (src: string | string[] | undefined): string[] => {
	if (!src) return [];
	if (Array.isArray(src)) return src;
	return [src];
};

// 背景图片处理工具函数
// 返回所有配置的图片（用于构建时渲染所有图片）
export const getBackgroundImages = (): BackgroundImages => {
	const bgSrc = backgroundWallpaper.src;

	if (
		typeof bgSrc === "object" &&
		bgSrc !== null &&
		!Array.isArray(bgSrc) &&
		("desktop" in bgSrc || "mobile" in bgSrc)
	) {
		const srcObj = bgSrc as {
			desktop?: string | string[];
			mobile?: string | string[];
		};
		const desktopImages = toArray(srcObj.desktop);
		const mobileImages = toArray(srcObj.mobile);

	// 优化：根据路径中的目录名称优先按照 DesktopWallpaper / MobileWallpaper 分类图片，
	// 避免手动配置错误导致竖图出现在 desktop 数组或横图出现在 mobile 数组。
	const desktopByFolder: string[] = [];
	const mobileByFolder: string[] = [];
	const others: string[] = [];
	[...desktopImages, ...mobileImages].forEach((p) => {
		const lower = p.toLowerCase();
		if (lower.includes("/mobilewallpaper/") || lower.includes("\\mobilewallpaper\\")) {
			mobileByFolder.push(p);
		} else if (lower.includes("/desktopwallpaper/") || lower.includes("\\desktopwallpaper\\")) {
			desktopByFolder.push(p);
		} else {
			others.push(p);
		}
	});
		const finalDesktop = desktopByFolder.length > 0 ? desktopByFolder : (desktopImages.length > 0 ? desktopImages : mobileImages);		const finalMobile = mobileByFolder.length > 0 ? mobileByFolder : (mobileImages.length > 0 ? mobileImages : desktopImages);
		return {
		desktop: finalDesktop,
		mobile: finalMobile,
		isMultiple: finalDesktop.length > 1 || finalMobile.length > 1,
	};
	}
	// 如果是字符串或数组，同时用于桌面端和移动端
	const images = toArray(bgSrc as string | string[]);
	return {
	desktop: images,
	mobile: images,
	isMultiple: images.length > 1,
	};
};

// 类型守卫函数
export const isBannerSrcObject = (
	src:
		| string
		| string[]
		| { desktop?: string | string[]; mobile?: string | string[] },
): src is { desktop?: string | string[]; mobile?: string | string[] } => {
	return (
		typeof src === "object" &&
		src !== null &&
		!Array.isArray(src) &&
		("desktop" in src || "mobile" in src)
	);
};

// 获取默认背景图片（返回第一张，用于 SEO 等场景）
export const getDefaultBackground = (): string => {
	const images = getBackgroundImages();
	return images.desktop[0] || images.mobile[0] || "";
};

// 检查是否为首页
export const isHomePage = (pathname: string): boolean => {
	// 获取 base URL
	const baseUrl = import.meta.env.BASE_URL || "/";
	const baseUrlNoSlash = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

	if (pathname === baseUrl) return true;
	if (pathname === baseUrlNoSlash) return true;
	if (pathname === "/") return true;

	return false;
};

// 获取横幅偏移量
export const getBannerOffset = (position = "center"): string => {
	const bannerOffsetByPosition = {
		top: "100vh",
		center: "50vh",
		bottom: "0",
	};
	return (
		bannerOffsetByPosition[position as keyof typeof bannerOffsetByPosition] ||
		"50vh"
	);
};
