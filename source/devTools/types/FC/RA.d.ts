declare namespace FC {
	namespace RA {

		interface GenericNumericTarget<T> {
			cond: "==" | ">=" | "<=" | ">" | "<";
			val: T;
		}
		type NumericTarget = GenericNumericTarget<number>;
		type ExpressiveNumericTarget = GenericNumericTarget<number | string>;

		interface RuleConditionEditorArguments {
			activation: PostFixRule;
			advancedMode: boolean;
		}

		interface RuleConditions extends RuleConditionEditorArguments{
			selectedSlaves: number[];
			excludedSlaves: number[];
			applyRuleOnce: boolean;
		}

		interface RuleSurgerySettings {
			accent: number | null;
			areolae: number | null;
			areolaeShape: "heart"|"star"|"circle" | null;
			bellyImplant: string | null;
			bodyhair: number | null;
			boobs: NumericRange | null;
			boobsImplantAllowReplacing: boolean;
			boobsImplantTypes: SizingImplantType[];
			boobLift: boolean;
			boobMesh: boolean;
			boobShape: FC.BreastShape | null;
			butt: NumericRange | null;
			buttImplantAllowReplacing: boolean;
			buttImplantTypes: SizingImplantType[];
			circumcision: boolean;
			chemicallyCastrate: boolean;
			cosmetic: number | null;
			earShape: number | null;
			eyes: number | null;
			faceShape: FaceShape | null;
			geld: boolean;
			genes: RuleGenesSettings;		
			hair: number | null;
			heels: number | null;
			hears: number | null;
			hips: number | null;
			hipsImplant: number | null;
			holes: number | null;
			horn: number | null;
			internalBalls: boolean;
			labiaplasty: boolean;
			lactation: number | null;
			lips: NumericRange | null;
			oophorectomy: boolean;
			ovaImplant: OvaryImplantType | null;
			ovaImplantAllowReplacing: boolean;
			prostate: number | null;
			removeDick: boolean;
			removePussy: boolean;
			shoulders: number | null;
			shouldersImplant: number | null;
			smells: number | null;
			sterilize: boolean | null;
			tastes: number | null;
			tummy: boolean | null;
			vasectomy: boolean | null;		
			voice: number | null;
		}

		interface RuleGenesSettings {
			aggressiveSperm: number | null,
			albinism: number | null,
			androgyny: number | null,
			dwarfism: number | null,
			fertility: number | null,
			flavoring: number | null,
			galactorrhea: number | null,
			gigantism: number | null,
			gigantomastia: number | null,
			hyperFertility: number | null,
			immortality: number | null,
			livestock: number | null,
			macromastia: number | null,
			mGain: number | null,
			mLoss: number | null,
			NCS: number | null,
			neoteny: number | null,
			polyhydramnios: number | null,
			potent: number | null,
			progenitor: number | null,
			progeria: number | null,
			rapidCellGrowth: number | null,
			rearLipedema: number | null,
			superfetation: number | null,
			uterineHypersensitivity: number | null,
			wellHung: number | null,
			wGain: number | null,
			wLoss: number | null,	
		}

		interface RuleGrowthSetters {
			boobs: ExpressiveNumericTarget | null;
			butt: ExpressiveNumericTarget | null;
			lips: ExpressiveNumericTarget | null;
			dick: ExpressiveNumericTarget | null;
			balls: ExpressiveNumericTarget | null;
			clit: ExpressiveNumericTarget | null;
			nipples: NippleShape[];
			intensity: boolean;
		}

		interface RuleReleaseSetters {
			masturbation: number;
			partner: number;
			facilityLeader: number;
			family: number;
			slaves: number;
			master: number;
		}

		//type Piercings = ;

		interface RuleSetters {
			releaseRules: RuleReleaseSetters;
			lactationRules: WithNone<"induce" | "maintain"> | null;
			mobilityRules: Rules.Mobility;
			restRules: FC.Rules.Rest;
			toyHole: FC.ToyHole;
			clitSetting: SmartPiercingSetting;
			clitSettingXY: number;
			clitSettingXX: number;
			clitSettingEnergy: number;
			speechRules: Rules.Speech;
			clothes: FC.Clothes;
			collar: FC.Collar;
			faceAccessory: string;
			mouthAccessory: WithNone<MouthAccessory>;
			shoes: WithNone<Shoes>;
			armAccessory: string;
			legAccessory: string;
			chastityVagina: 0 | 1 | 2;
			chastityAnus: 0 | 1 | 2;
			chastityPenis: number;
			virginAccessory: string;
			aVirginAccessory: string;
			vaginalAccessory: string;
			aVirginDickAccessory: string;
			dickAccessory: string;
			bellyAccessory: FC.BellyAccessory;
			buttplug: string;
			aVirginButtplug: string;
			vaginalAttachment: string;
			buttplugAttachment: string;
			iris: string;
			pupil: string;
			sclera: string;
			makeup: number;
			nails: number;
			hColor: string;
			hLength: number;
			haircuts: number;
			hStyle: FC.HairStyle;
			eyebrowHColor: string;
			eyebrowHStyle: string;
			eyebrowFullness: FC.EyebrowThickness;
			markings: "remove beauty marks" | "remove birthmarks" | "remove both";
			pubicHColor: string;
			pubicHStyle: string;
			piercing: InstanceType<typeof App.Entity.completePiercingStateRA>;
			vaginaLube: number;
			boobsTat: string | number;
			buttTat: string | number;
			vaginaTat: string | number;
			dickTat: string | number;
			lipsTat: string | number;
			anusTat: string | number;
			shouldersTat: string | number;
			armsTat: string | number;
			legsTat: string | number;
			backTat: string | number;
			stampTat: string | number;
			birthsTat: string | number;
			abortionTat: string | number;
			pitRules: number;
			arenaRules: number;
			curatives: number;
			livingRules: Rules.Living;
			relationshipRules: Rules.Relationship;
			standardPunishment: Rules.Punishment;
			standardReward: Rules.Reward;
			weight: NumericRange;
			diet: string;
			dietCum: 0 | 1 | 2;
			dietMilk: FC.dietMilkType;
			onDiet: number;
			muscles: NumericTarget;
			XY: number;
			XX: number;
			gelding: number;
			null: number;
			ballslave: number;
			preg: boolean;
			abortion: string[];
			growth: RuleGrowthSetters;
			hyper_drugs: boolean;
			aphrodisiacs: number;
			autoBrand: number;
			pornFeed: number;
			pornFameSpending: number;
			dietGrowthSupport: number;
			eyewear: string;
			earwear: string;
			setAssignment: Assignment;
			facilityRemove: boolean;
			removalAssignment: Assignment;
			surgery: RuleSurgerySettings;
			underArmHColor: string;
			underArmHStyle: string;
			drug: FC.Drug;
			eyes: string;
			pregSpeed: string;
			bellyImplantVol: number;
			teeth: string;
			label: string;
			removeLabel: string;
			skinColor: string;
			inflationType: FC.InflationLiquid;
			brandTarget: string;
			brandDesign: string;
			scarTarget: string;
			scarDesign: string;
			hornColor: string;
			labelTagsClear: boolean;
			choosesOwnClothes: 0 | 1;
			pronoun: App.Data.Pronouns.Kind;
			posePrompt: string;
			expressionPositivePrompt: string;
			expressionNegativePrompt: string;
			positivePrompt: string;
			negativePrompt: string;
			facePrompt: string;
			overridePrompts: boolean;
			openPoseType: "Library" | "JSON" | "PNG";
			openPoseName: string;
			aiAutoRegenExclude: FC.Bool;
		}

		interface Rule {
			ID: string;
			name: string;
			condition: RuleConditions;
			set: RuleSetters;
		}

		type PostFixRule = Array<string | number | boolean>

		interface SlaveActions {
			sizingDrug?: Drug;
		}

		interface Actions {
			slaves: Record<number, SlaveActions>;
		}
	}
}
