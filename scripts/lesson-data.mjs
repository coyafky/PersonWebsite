export const LIGHTING_DIRECTIONS = [
	{
		id: "front",
		label: "顺光",
		description: "光线从相机方向照向人物，面部受光均匀，画面清楚、直接。",
		prompt: "顺光，光线从相机方向照向主体，人物面部受光均匀，阴影柔和。",
		src: "/images/course/gpt-image-2/lesson6/08.svg",
	},
	{
		id: "side",
		label: "侧光",
		description:
			"光线从主体侧面进入，明暗分区明显，适合强调脸部或材质的立体结构。",
		prompt: "侧光，光线从主体右侧进入，面部与服装形成清晰但自然的明暗层次。",
		src: "/images/course/gpt-image-2/lesson6/07.svg",
	},
	{
		id: "back",
		label: "逆光",
		description:
			"光线位于主体后方，轮廓更突出，主体正面可能进入剪影或低曝光状态。",
		prompt:
			"逆光，太阳位于主体后方，人物轮廓出现清晰边缘光，正面保留适度细节。",
		src: "/images/course/gpt-image-2/lesson6/09.svg",
	},
	{
		id: "rim",
		label: "侧逆光",
		description:
			"光线从主体后侧斜向进入，同时保留侧面细节，兼顾轮廓光和空间层次。",
		prompt:
			"侧逆光，光线从主体右后方斜向照射，发丝与肩部有轮廓光，侧面保留材质细节。",
		src: "/images/course/gpt-image-2/lesson6/10.svg",
	},
];
export const STYLE_TEMPLATES = [
	{
		id: "car-commercial",
		label: "汽车商业广告",
		description: "高级商业摄影、清晰产品轮廓、克制背景与有方向性的高光。",
	},
	{
		id: "white-product",
		label: "白底电商产品",
		description: "干净白底、主体居中、边缘清晰，适合商品主图与目录展示。",
	},
	{
		id: "film-poster",
		label: "电影感海报",
		description: "有叙事感的环境、明确的视觉中心、电影级光影与色彩层次。",
	},
];
export const VISUAL_DIMENSIONS = [
	{
		id: "lighting",
		label: "光影",
		description: "大型条形柔光源、连续金属高光、轻微轮廓光",
	},
	{
		id: "composition",
		label: "构图",
		description: "主体位于视觉中心偏下，保留顶部留白，画面边缘不裁切主体",
	},
	{
		id: "material",
		label: "材质",
		description: "真实金属反射、清晰接缝、适度粗糙度，避免塑料感",
	},
	{
		id: "camera",
		label: "镜头",
		description: "三分之四侧前视角，中等焦段，透视自然，主体比例稳定",
	},
];
export const DEFAULT_DIMENSIONS = [
	{
		english: "01 · Story Arc",
		title: "故事结构",
		description: "开端、发展、转折、结局",
	},
	{
		english: "02 · Character Consistency",
		title: "角色一致性",
		description: "身份、外貌、服装、配饰",
	},
	{
		english: "03 · Scene Continuity",
		title: "场景连续性",
		description: "地点、建筑、道具、天气",
	},
	{
		english: "04 · Shot Progression",
		title: "镜头衔接",
		description: "远景、中景、近景、特写",
	},
	{
		english: "05 · Action Continuity",
		title: "动作连续性",
		description: "姿态、运动方向、接触关系",
	},
	{
		english: "06 · Emotional Progression",
		title: "情绪递进",
		description: "期待、好奇、紧张、释然",
	},
	{
		english: "07 · Time Continuity",
		title: "时间连续性",
		description: "昼夜变化、光线、事件先后",
	},
	{
		english: "08 · Visual Consistency",
		title: "视觉语言一致性",
		description: "色调、画幅、风格、排版",
	},
];
