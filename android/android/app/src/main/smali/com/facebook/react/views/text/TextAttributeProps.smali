.class public final Lcom/facebook/react/views/text/TextAttributeProps;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/TextAttributeProps$Companion;,
        Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

.field private static final DEFAULT_BREAK_STRATEGY:I = 0x1

.field private static final DEFAULT_HYPHENATION_FREQUENCY:I = 0x0

.field private static final DEFAULT_JUSTIFICATION_MODE:I

.field private static final DEFAULT_TEXT_SHADOW_COLOR:I = 0x55000000

.field private static final PROP_SHADOW_COLOR:Ljava/lang/String; = "textShadowColor"

.field private static final PROP_SHADOW_OFFSET:Ljava/lang/String; = "textShadowOffset"

.field private static final PROP_SHADOW_OFFSET_HEIGHT:Ljava/lang/String; = "height"

.field private static final PROP_SHADOW_OFFSET_WIDTH:Ljava/lang/String; = "width"

.field private static final PROP_SHADOW_RADIUS:Ljava/lang/String; = "textShadowRadius"

.field private static final PROP_TEXT_TRANSFORM:Ljava/lang/String; = "textTransform"

.field public static final TA_KEY_ACCESSIBILITY_ROLE:I = 0x18

.field public static final TA_KEY_ALIGNMENT:I = 0xc

.field public static final TA_KEY_ALLOW_FONT_SCALING:I = 0x9

.field public static final TA_KEY_BACKGROUND_COLOR:I = 0x1

.field public static final TA_KEY_BEST_WRITING_DIRECTION:I = 0xd

.field public static final TA_KEY_FONT_FAMILY:I = 0x3

.field public static final TA_KEY_FONT_SIZE:I = 0x4

.field public static final TA_KEY_FONT_SIZE_MULTIPLIER:I = 0x5

.field public static final TA_KEY_FONT_STYLE:I = 0x7

.field public static final TA_KEY_FONT_VARIANT:I = 0x8

.field public static final TA_KEY_FONT_VARIATION_SETTINGS:I = 0x1f

.field public static final TA_KEY_FONT_WEIGHT:I = 0x6

.field public static final TA_KEY_FOREGROUND_COLOR:I = 0x0

.field public static final TA_KEY_IS_HIGHLIGHTED:I = 0x16

.field public static final TA_KEY_LAYOUT_DIRECTION:I = 0x17

.field public static final TA_KEY_LETTER_SPACING:I = 0xa

.field public static final TA_KEY_LINE_BREAK_STRATEGY:I = 0x19

.field public static final TA_KEY_LINE_HEIGHT:I = 0xb

.field public static final TA_KEY_MAX_FONT_SIZE_MULTIPLIER:I = 0x1d

.field public static final TA_KEY_OPACITY:I = 0x2

.field public static final TA_KEY_ROLE:I = 0x1a

.field public static final TA_KEY_TEXT_DECORATION_COLOR:I = 0xe

.field public static final TA_KEY_TEXT_DECORATION_LINE:I = 0xf

.field public static final TA_KEY_TEXT_DECORATION_STYLE:I = 0x10

.field public static final TA_KEY_TEXT_EFFECTS:I = 0x1e

.field public static final TA_KEY_TEXT_SHADOW_COLOR:I = 0x13

.field public static final TA_KEY_TEXT_SHADOW_OFFSET_DX:I = 0x14

.field public static final TA_KEY_TEXT_SHADOW_OFFSET_DY:I = 0x15

.field public static final TA_KEY_TEXT_SHADOW_RADIUS:I = 0x12

.field public static final TA_KEY_TEXT_TRANSFORM:I = 0x1b

.field private static final TE_KEY_NAME:I = 0x0

.field private static final TE_KEY_PROPS:I = 0x1

.field public static final UNSET:I = -0x1


# instance fields
.field private accessibilityRole:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

.field private allowFontScaling:Z

.field private backgroundColor:Ljava/lang/Integer;

.field private color:Ljava/lang/Integer;

.field private fontFamily:Ljava/lang/String;

.field private fontFeatureSettings:Ljava/lang/String;

.field private fontSize:I

.field private fontSizeInput:F

.field private fontStyle:I

.field private fontVariationSettings:Ljava/lang/String;

.field private fontWeight:I

.field private includeFontPadding:Z

.field private isBackgroundColorSet:Z

.field private isColorSet:Z

.field private isLineThroughTextDecorationSet:Z

.field private isUnderlineTextDecorationSet:Z

.field private layoutDirection:I

.field private letterSpacingInput:F

.field private lineHeight:F

.field private lineHeightInput:F

.field private maxFontSizeMultiplier:F

.field private numberOfLines:I

.field private opacity:F

.field private role:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

.field private textDecorationColor:I

.field private textDecorationStyle:Lcom/facebook/react/views/text/TextDecorationStyle;

.field private textEffects:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;",
            ">;"
        }
    .end annotation
.end field

.field private textShadowColor:I

.field private textShadowOffsetDx:F

.field private textShadowOffsetDy:F

.field private textShadowRadius:F

.field private textTransform:Lcom/facebook/react/views/text/TextTransform;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    sput v0, Lcom/facebook/react/views/text/TextAttributeProps;->DEFAULT_JUSTIFICATION_MODE:I

    .line 11
    .line 12
    return-void
.end method

.method private constructor <init>()V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/high16 v0, 0x7fc00000    # Float.NaN

    .line 5
    .line 6
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeight:F

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    iput-boolean v1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 10
    .line 11
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 12
    .line 13
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->opacity:F

    .line 14
    .line 15
    const/4 v2, -0x1

    .line 16
    iput v2, p0, Lcom/facebook/react/views/text/TextAttributeProps;->numberOfLines:I

    .line 17
    .line 18
    iput v2, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSize:I

    .line 19
    .line 20
    const/high16 v3, -0x40800000    # -1.0f

    .line 21
    .line 22
    iput v3, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSizeInput:F

    .line 23
    .line 24
    iput v3, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeightInput:F

    .line 25
    .line 26
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->letterSpacingInput:F

    .line 27
    .line 28
    iput v2, p0, Lcom/facebook/react/views/text/TextAttributeProps;->layoutDirection:I

    .line 29
    .line 30
    sget-object v0, Lcom/facebook/react/views/text/TextTransform;->NONE:Lcom/facebook/react/views/text/TextTransform;

    .line 31
    .line 32
    iput-object v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 33
    .line 34
    sget-object v0, Lcom/facebook/react/views/text/TextDecorationStyle;->SOLID:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 35
    .line 36
    iput-object v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textDecorationStyle:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 37
    .line 38
    iput-boolean v1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->includeFontPadding:Z

    .line 39
    .line 40
    sget-object v0, Lvk0;->W:Lvk0;

    .line 41
    .line 42
    iput-object v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textEffects:Ljava/util/List;

    .line 43
    .line 44
    iput v2, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontStyle:I

    .line 45
    .line 46
    iput v2, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontWeight:I

    .line 47
    .line 48
    const/4 v0, 0x0

    .line 49
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    iput-object v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->backgroundColor:Ljava/lang/Integer;

    .line 54
    .line 55
    const/high16 v0, 0x55000000

    .line 56
    .line 57
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowColor:I

    .line 58
    .line 59
    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 60
    invoke-direct {p0}, Lcom/facebook/react/views/text/TextAttributeProps;-><init>()V

    return-void
.end method

.method public static final synthetic access$getDEFAULT_JUSTIFICATION_MODE$cp()I
    .locals 1

    .line 1
    sget v0, Lcom/facebook/react/views/text/TextAttributeProps;->DEFAULT_JUSTIFICATION_MODE:I

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$setAccessibilityRole(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setAccessibilityRole(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setAllowFontScaling(Lcom/facebook/react/views/text/TextAttributeProps;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setAllowFontScaling(Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setBackgroundColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setBackgroundColor(Ljava/lang/Integer;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setColor(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/Integer;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setColor(Ljava/lang/Integer;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setFontFamily$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setFontSize(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontSize(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setFontStyle(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontStyle(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setFontVariant(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontVariant(Lcom/facebook/react/bridge/ReadableArray;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setFontVariant(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/common/mapbuffer/MapBuffer;)V
    .locals 0

    .line 5
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontVariant(Lcom/facebook/react/common/mapbuffer/MapBuffer;)V

    return-void
.end method

.method public static final synthetic access$setFontVariationSettings$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontVariationSettings:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setFontWeight(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontWeight(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setIncludeFontPadding$p(Lcom/facebook/react/views/text/TextAttributeProps;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->includeFontPadding:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLayoutDirection(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setLayoutDirection(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setLetterSpacing(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setLetterSpacing(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setLineHeight(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setLineHeight(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setMaxFontSizeMultiplier(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setMaxFontSizeMultiplier(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setNumberOfLines(Lcom/facebook/react/views/text/TextAttributeProps;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setNumberOfLines(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setOpacity$p(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->opacity:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setRole(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setRole(Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setRole(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 5
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setRole(Ljava/lang/String;)V

    return-void
.end method

.method public static final synthetic access$setTextDecorationColor$p(Lcom/facebook/react/views/text/TextAttributeProps;I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textDecorationColor:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setTextDecorationLine(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextDecorationLine(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setTextDecorationStyle$p(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/views/text/TextDecorationStyle;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textDecorationStyle:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setTextEffects$p(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/util/List;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textEffects:Ljava/util/List;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setTextShadowColor(Lcom/facebook/react/views/text/TextAttributeProps;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowColor(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setTextShadowOffset(Lcom/facebook/react/views/text/TextAttributeProps;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffset(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setTextShadowOffsetDx(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffsetDx(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setTextShadowOffsetDy(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffsetDy(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setTextShadowRadius(Lcom/facebook/react/views/text/TextAttributeProps;F)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowRadius(F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setTextTransform(Lcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextTransform(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic getEffectiveLineHeight$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private final setAccessibilityRole(Ljava/lang/String;)V
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;->Companion:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole$Companion;

    .line 6
    .line 7
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole$Companion;->fromValue(Ljava/lang/String;)Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    :goto_0
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->accessibilityRole:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 12
    .line 13
    return-void
.end method

.method private final setAllowFontScaling(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 2
    .line 3
    if-eq p1, v0, :cond_0

    .line 4
    .line 5
    iput-boolean p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 6
    .line 7
    iget p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSizeInput:F

    .line 8
    .line 9
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontSize(F)V

    .line 10
    .line 11
    .line 12
    iget p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeightInput:F

    .line 13
    .line 14
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setLineHeight(F)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method private final setBackgroundColor(Ljava/lang/Integer;)V
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    const/4 v0, 0x0

    .line 6
    :goto_0
    iput-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isBackgroundColorSet:Z

    .line 7
    .line 8
    if-eqz p1, :cond_1

    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->backgroundColor:Ljava/lang/Integer;

    .line 11
    .line 12
    :cond_1
    return-void
.end method

.method private final setColor(Ljava/lang/Integer;)V
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    const/4 v0, 0x0

    .line 6
    :goto_0
    iput-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isColorSet:Z

    .line 7
    .line 8
    if-eqz p1, :cond_1

    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->color:Ljava/lang/Integer;

    .line 11
    .line 12
    :cond_1
    return-void
.end method

.method private final setFontSize(F)V
    .locals 2

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSizeInput:F

    .line 2
    .line 3
    const/high16 v0, -0x40800000    # -1.0f

    .line 4
    .line 5
    cmpg-float v0, p1, v0

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 14
    .line 15
    invoke-static {p1, v0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP(FF)F

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    float-to-double v0, p1

    .line 20
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 21
    .line 22
    .line 23
    move-result-wide v0

    .line 24
    :goto_0
    double-to-float p1, v0

    .line 25
    goto :goto_1

    .line 26
    :cond_0
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    float-to-double v0, p1

    .line 31
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 32
    .line 33
    .line 34
    move-result-wide v0

    .line 35
    goto :goto_0

    .line 36
    :cond_1
    :goto_1
    float-to-int p1, p1

    .line 37
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSize:I

    .line 38
    .line 39
    return-void
.end method

.method private final setFontStyle(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontStyle(Ljava/lang/String;)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontStyle:I

    .line 6
    .line 7
    return-void
.end method

.method private final setFontVariant(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    .line 431
    invoke-static {p1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontVariant(Lcom/facebook/react/bridge/ReadableArray;)Ljava/lang/String;

    move-result-object p1

    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontFeatureSettings:Ljava/lang/String;

    return-void
.end method

.method private final setFontVariant(Lcom/facebook/react/common/mapbuffer/MapBuffer;)V
    .locals 7

    .line 1
    if-eqz p1, :cond_2

    .line 2
    .line 3
    invoke-interface {p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    new-instance v1, Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;

    .line 29
    .line 30
    invoke-interface {v0}, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;->getStringValue()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    if-eqz v0, :cond_0

    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    sparse-switch v2, :sswitch_data_0

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :sswitch_0
    const-string v2, "stylistic-seventeen"

    .line 45
    .line 46
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-eqz v0, :cond_0

    .line 51
    .line 52
    const-string v0, "\'ss17\'"

    .line 53
    .line 54
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :sswitch_1
    const-string v2, "stylistic-fourteen"

    .line 59
    .line 60
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    if-eqz v0, :cond_0

    .line 65
    .line 66
    const-string v0, "\'ss14\'"

    .line 67
    .line 68
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :sswitch_2
    const-string v2, "stylistic-nineteen"

    .line 73
    .line 74
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    if-eqz v0, :cond_0

    .line 79
    .line 80
    const-string v0, "\'ss19\'"

    .line 81
    .line 82
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    goto :goto_0

    .line 86
    :sswitch_3
    const-string v2, "small-caps"

    .line 87
    .line 88
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    move-result v0

    .line 92
    if-eqz v0, :cond_0

    .line 93
    .line 94
    const-string v0, "\'smcp\'"

    .line 95
    .line 96
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    goto :goto_0

    .line 100
    :sswitch_4
    const-string v2, "stylistic-twenty"

    .line 101
    .line 102
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    if-eqz v0, :cond_0

    .line 107
    .line 108
    const-string v0, "\'ss20\'"

    .line 109
    .line 110
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    goto :goto_0

    .line 114
    :sswitch_5
    const-string v2, "stylistic-twelve"

    .line 115
    .line 116
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    if-eqz v0, :cond_0

    .line 121
    .line 122
    const-string v0, "\'ss12\'"

    .line 123
    .line 124
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    goto :goto_0

    .line 128
    :sswitch_6
    const-string v2, "stylistic-sixteen"

    .line 129
    .line 130
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 131
    .line 132
    .line 133
    move-result v0

    .line 134
    if-eqz v0, :cond_0

    .line 135
    .line 136
    const-string v0, "\'ss16\'"

    .line 137
    .line 138
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    goto :goto_0

    .line 142
    :sswitch_7
    const-string v2, "stylistic-two"

    .line 143
    .line 144
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 145
    .line 146
    .line 147
    move-result v0

    .line 148
    if-eqz v0, :cond_0

    .line 149
    .line 150
    const-string v0, "\'ss02\'"

    .line 151
    .line 152
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    goto/16 :goto_0

    .line 156
    .line 157
    :sswitch_8
    const-string v2, "stylistic-ten"

    .line 158
    .line 159
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    if-eqz v0, :cond_0

    .line 164
    .line 165
    const-string v0, "\'ss10\'"

    .line 166
    .line 167
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    goto/16 :goto_0

    .line 171
    .line 172
    :sswitch_9
    const-string v2, "stylistic-six"

    .line 173
    .line 174
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v0

    .line 178
    if-eqz v0, :cond_0

    .line 179
    .line 180
    const-string v0, "\'ss06\'"

    .line 181
    .line 182
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 183
    .line 184
    .line 185
    goto/16 :goto_0

    .line 186
    .line 187
    :sswitch_a
    const-string v2, "stylistic-one"

    .line 188
    .line 189
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 190
    .line 191
    .line 192
    move-result v0

    .line 193
    if-eqz v0, :cond_0

    .line 194
    .line 195
    const-string v0, "\'ss01\'"

    .line 196
    .line 197
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 198
    .line 199
    .line 200
    goto/16 :goto_0

    .line 201
    .line 202
    :sswitch_b
    const-string v2, "stylistic-nine"

    .line 203
    .line 204
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    move-result v0

    .line 208
    if-eqz v0, :cond_0

    .line 209
    .line 210
    const-string v0, "\'ss09\'"

    .line 211
    .line 212
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 213
    .line 214
    .line 215
    goto/16 :goto_0

    .line 216
    .line 217
    :sswitch_c
    const-string v2, "stylistic-four"

    .line 218
    .line 219
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 220
    .line 221
    .line 222
    move-result v0

    .line 223
    if-eqz v0, :cond_0

    .line 224
    .line 225
    const-string v0, "\'ss04\'"

    .line 226
    .line 227
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    goto/16 :goto_0

    .line 231
    .line 232
    :sswitch_d
    const-string v2, "stylistic-five"

    .line 233
    .line 234
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    if-eqz v0, :cond_0

    .line 239
    .line 240
    const-string v0, "\'ss05\'"

    .line 241
    .line 242
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 243
    .line 244
    .line 245
    goto/16 :goto_0

    .line 246
    .line 247
    :sswitch_e
    const-string v2, "stylistic-eleven"

    .line 248
    .line 249
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 250
    .line 251
    .line 252
    move-result v0

    .line 253
    if-eqz v0, :cond_0

    .line 254
    .line 255
    const-string v0, "\'ss11\'"

    .line 256
    .line 257
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 258
    .line 259
    .line 260
    goto/16 :goto_0

    .line 261
    .line 262
    :sswitch_f
    const-string v2, "stylistic-three"

    .line 263
    .line 264
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 265
    .line 266
    .line 267
    move-result v0

    .line 268
    if-eqz v0, :cond_0

    .line 269
    .line 270
    const-string v0, "\'ss03\'"

    .line 271
    .line 272
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 273
    .line 274
    .line 275
    goto/16 :goto_0

    .line 276
    .line 277
    :sswitch_10
    const-string v2, "stylistic-seven"

    .line 278
    .line 279
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 280
    .line 281
    .line 282
    move-result v0

    .line 283
    if-eqz v0, :cond_0

    .line 284
    .line 285
    const-string v0, "\'ss07\'"

    .line 286
    .line 287
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 288
    .line 289
    .line 290
    goto/16 :goto_0

    .line 291
    .line 292
    :sswitch_11
    const-string v2, "stylistic-eight"

    .line 293
    .line 294
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    move-result v0

    .line 298
    if-eqz v0, :cond_0

    .line 299
    .line 300
    const-string v0, "\'ss08\'"

    .line 301
    .line 302
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 303
    .line 304
    .line 305
    goto/16 :goto_0

    .line 306
    .line 307
    :sswitch_12
    const-string v2, "oldstyle-nums"

    .line 308
    .line 309
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 310
    .line 311
    .line 312
    move-result v0

    .line 313
    if-eqz v0, :cond_0

    .line 314
    .line 315
    const-string v0, "\'onum\'"

    .line 316
    .line 317
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 318
    .line 319
    .line 320
    goto/16 :goto_0

    .line 321
    .line 322
    :sswitch_13
    const-string v2, "tabular-nums"

    .line 323
    .line 324
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 325
    .line 326
    .line 327
    move-result v0

    .line 328
    if-eqz v0, :cond_0

    .line 329
    .line 330
    const-string v0, "\'tnum\'"

    .line 331
    .line 332
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 333
    .line 334
    .line 335
    goto/16 :goto_0

    .line 336
    .line 337
    :sswitch_14
    const-string v2, "lining-nums"

    .line 338
    .line 339
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 340
    .line 341
    .line 342
    move-result v0

    .line 343
    if-eqz v0, :cond_0

    .line 344
    .line 345
    const-string v0, "\'lnum\'"

    .line 346
    .line 347
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 348
    .line 349
    .line 350
    goto/16 :goto_0

    .line 351
    .line 352
    :sswitch_15
    const-string v2, "proportional-nums"

    .line 353
    .line 354
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 355
    .line 356
    .line 357
    move-result v0

    .line 358
    if-eqz v0, :cond_0

    .line 359
    .line 360
    const-string v0, "\'pnum\'"

    .line 361
    .line 362
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 363
    .line 364
    .line 365
    goto/16 :goto_0

    .line 366
    .line 367
    :sswitch_16
    const-string v2, "stylistic-eighteen"

    .line 368
    .line 369
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 370
    .line 371
    .line 372
    move-result v0

    .line 373
    if-eqz v0, :cond_0

    .line 374
    .line 375
    const-string v0, "\'ss18\'"

    .line 376
    .line 377
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 378
    .line 379
    .line 380
    goto/16 :goto_0

    .line 381
    .line 382
    :sswitch_17
    const-string v2, "stylistic-fifteen"

    .line 383
    .line 384
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 385
    .line 386
    .line 387
    move-result v0

    .line 388
    if-eqz v0, :cond_0

    .line 389
    .line 390
    const-string v0, "\'ss15\'"

    .line 391
    .line 392
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 393
    .line 394
    .line 395
    goto/16 :goto_0

    .line 396
    .line 397
    :sswitch_18
    const-string v2, "stylistic-thirteen"

    .line 398
    .line 399
    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 400
    .line 401
    .line 402
    move-result v0

    .line 403
    if-eqz v0, :cond_0

    .line 404
    .line 405
    const-string v0, "\'ss13\'"

    .line 406
    .line 407
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 408
    .line 409
    .line 410
    goto/16 :goto_0

    .line 411
    .line 412
    :cond_1
    const/4 v5, 0x0

    .line 413
    const/16 v6, 0x3e

    .line 414
    .line 415
    const-string v2, ", "

    .line 416
    .line 417
    const/4 v3, 0x0

    .line 418
    const/4 v4, 0x0

    .line 419
    invoke-static/range {v1 .. v6}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 420
    .line 421
    .line 422
    move-result-object p1

    .line 423
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontFeatureSettings:Ljava/lang/String;

    .line 424
    .line 425
    return-void

    .line 426
    :cond_2
    const/4 p1, 0x0

    .line 427
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontFeatureSettings:Ljava/lang/String;

    .line 428
    .line 429
    return-void

    .line 430
    nop

    .line 431
    :sswitch_data_0
    .sparse-switch
        -0x7634064c -> :sswitch_18
        -0x733f3500 -> :sswitch_17
        -0x5b760864 -> :sswitch_16
        -0x473fc7cb -> :sswitch_15
        -0x3f4391b7 -> :sswitch_14
        -0x2e038ca3 -> :sswitch_13
        -0x2751e650 -> :sswitch_12
        0x11ac52f2 -> :sswitch_11
        0x12700270 -> :sswitch_10
        0x127f6801 -> :sswitch_f
        0x24079c3e -> :sswitch_e
        0x3a60dbef -> :sswitch_d
        0x3a60f263 -> :sswitch_c
        0x3a647def -> :sswitch_b
        0x3bb0ad89 -> :sswitch_a
        0x3bb0bc05 -> :sswitch_9
        0x3bb0bf40 -> :sswitch_8
        0x3bb0c16f -> :sswitch_7
        0x3d6f745f -> :sswitch_6
        0x3e3b2c96 -> :sswitch_5
        0x3e3b33ee -> :sswitch_4
        0x468813e7 -> :sswitch_3
        0x573c3149 -> :sswitch_2
        0x62414bbd -> :sswitch_1
        0x7cff8d4a -> :sswitch_0
    .end sparse-switch
.end method

.method private final setFontWeight(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontWeight(Ljava/lang/String;)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontWeight:I

    .line 6
    .line 7
    return-void
.end method

.method private final setLayoutDirection(Ljava/lang/String;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getLayoutDirection(Ljava/lang/String;)I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->layoutDirection:I

    .line 8
    .line 9
    return-void
.end method

.method private final setLetterSpacing(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->letterSpacingInput:F

    .line 2
    .line 3
    return-void
.end method

.method private final setLineHeight(F)V
    .locals 1

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeightInput:F

    .line 2
    .line 3
    const/high16 v0, -0x40800000    # -1.0f

    .line 4
    .line 5
    cmpg-float v0, p1, v0

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const/high16 p1, 0x7fc00000    # Float.NaN

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 13
    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 17
    .line 18
    invoke-static {p1, v0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP(FF)F

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    :goto_0
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeight:F

    .line 28
    .line 29
    return-void
.end method

.method private final setMaxFontSizeMultiplier(F)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    cmpg-float v0, p1, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 9
    .line 10
    iget p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSizeInput:F

    .line 11
    .line 12
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setFontSize(F)V

    .line 13
    .line 14
    .line 15
    iget p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeightInput:F

    .line 16
    .line 17
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setLineHeight(F)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private final setNumberOfLines(I)V
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, -0x1

    .line 4
    :cond_0
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->numberOfLines:I

    .line 5
    .line 6
    return-void
.end method

.method private final setRole(Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;)V
    .locals 0

    .line 16
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->role:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    return-void
.end method

.method private final setRole(Ljava/lang/String;)V
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->role:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;->Companion:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role$Companion;

    .line 8
    .line 9
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role$Companion;->fromValue(Ljava/lang/String;)Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->role:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 14
    .line 15
    return-void
.end method

.method private final setTextDecorationLine(Ljava/lang/String;)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isUnderlineTextDecorationSet:Z

    .line 3
    .line 4
    iput-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isLineThroughTextDecorationSet:Z

    .line 5
    .line 6
    if-eqz p1, :cond_2

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    new-array v2, v1, [C

    .line 10
    .line 11
    const/16 v3, 0x2d

    .line 12
    .line 13
    aput-char v3, v2, v0

    .line 14
    .line 15
    const/4 v0, 0x6

    .line 16
    invoke-static {p1, v2, v0}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-eqz v0, :cond_2

    .line 29
    .line 30
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    check-cast v0, Ljava/lang/String;

    .line 35
    .line 36
    const-string v2, "underline"

    .line 37
    .line 38
    invoke-virtual {v2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    if-eqz v2, :cond_1

    .line 43
    .line 44
    iput-boolean v1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isUnderlineTextDecorationSet:Z

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    const-string v2, "strikethrough"

    .line 48
    .line 49
    invoke-virtual {v2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-eqz v0, :cond_0

    .line 54
    .line 55
    iput-boolean v1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isLineThroughTextDecorationSet:Z

    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_2
    return-void
.end method

.method private final setTextShadowColor(I)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowColor:I

    .line 2
    .line 3
    if-eq p1, v0, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowColor:I

    .line 6
    .line 7
    :cond_0
    return-void
.end method

.method private final setTextShadowOffset(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffsetDx(F)V

    .line 3
    .line 4
    .line 5
    invoke-direct {p0, v0}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffsetDy(F)V

    .line 6
    .line 7
    .line 8
    if-eqz p1, :cond_1

    .line 9
    .line 10
    const-string v0, "width"

    .line 11
    .line 12
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-nez v1, :cond_0

    .line 23
    .line 24
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 25
    .line 26
    .line 27
    move-result-wide v0

    .line 28
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    invoke-direct {p0, v0}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffsetDx(F)V

    .line 33
    .line 34
    .line 35
    :cond_0
    const-string v0, "height"

    .line 36
    .line 37
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_1

    .line 42
    .line 43
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-nez v1, :cond_1

    .line 48
    .line 49
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 50
    .line 51
    .line 52
    move-result-wide v0

    .line 53
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 54
    .line 55
    .line 56
    move-result p1

    .line 57
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextAttributeProps;->setTextShadowOffsetDy(F)V

    .line 58
    .line 59
    .line 60
    :cond_1
    return-void
.end method

.method private final setTextShadowOffsetDx(F)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowOffsetDx:F

    .line 6
    .line 7
    return-void
.end method

.method private final setTextShadowOffsetDy(F)V
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowOffsetDy:F

    .line 6
    .line 7
    return-void
.end method

.method private final setTextShadowRadius(F)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowRadius:F

    .line 2
    .line 3
    cmpg-float v0, p1, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowRadius:F

    .line 9
    .line 10
    return-void
.end method

.method private final setTextTransform(Ljava/lang/String;)V
    .locals 1

    .line 1
    if-eqz p1, :cond_2

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    sparse-switch v0, :sswitch_data_0

    .line 8
    .line 9
    .line 10
    goto :goto_0

    .line 11
    :sswitch_0
    const-string v0, "uppercase"

    .line 12
    .line 13
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    sget-object p1, Lcom/facebook/react/views/text/TextTransform;->UPPERCASE:Lcom/facebook/react/views/text/TextTransform;

    .line 20
    .line 21
    goto :goto_1

    .line 22
    :sswitch_1
    const-string v0, "none"

    .line 23
    .line 24
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-nez v0, :cond_2

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :sswitch_2
    const-string v0, "lowercase"

    .line 32
    .line 33
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_0

    .line 38
    .line 39
    sget-object p1, Lcom/facebook/react/views/text/TextTransform;->LOWERCASE:Lcom/facebook/react/views/text/TextTransform;

    .line 40
    .line 41
    goto :goto_1

    .line 42
    :sswitch_3
    const-string v0, "capitalize"

    .line 43
    .line 44
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-nez v0, :cond_1

    .line 49
    .line 50
    :cond_0
    :goto_0
    const-string v0, "Invalid textTransform: "

    .line 51
    .line 52
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    const-string v0, "ReactNative"

    .line 57
    .line 58
    invoke-static {v0, p1}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    sget-object p1, Lcom/facebook/react/views/text/TextTransform;->NONE:Lcom/facebook/react/views/text/TextTransform;

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_1
    sget-object p1, Lcom/facebook/react/views/text/TextTransform;->CAPITALIZE:Lcom/facebook/react/views/text/TextTransform;

    .line 65
    .line 66
    goto :goto_1

    .line 67
    :cond_2
    sget-object p1, Lcom/facebook/react/views/text/TextTransform;->NONE:Lcom/facebook/react/views/text/TextTransform;

    .line 68
    .line 69
    :goto_1
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 70
    .line 71
    return-void

    .line 72
    nop

    :sswitch_data_0
    .sparse-switch
        -0x693d8114 -> :sswitch_3
        -0x1eaac24f -> :sswitch_2
        0x33af38 -> :sswitch_1
        0xd52b2d2 -> :sswitch_0
    .end sparse-switch
.end method


# virtual methods
.method public final getAccessibilityRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->accessibilityRole:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAllowFontScaling()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getBackgroundColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->backgroundColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->color:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEffectiveLetterSpacing()F
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributeProps;->getLetterSpacing()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final getEffectiveLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontFeatureSettings()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontFeatureSettings:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getFontStyle()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontStyle:I

    .line 2
    .line 3
    return p0
.end method

.method public final getFontVariationSettings()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontVariationSettings:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontWeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontWeight:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLayoutDirection()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->layoutDirection:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLetterSpacing()F
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->allowFontScaling:Z

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->letterSpacingInput:F

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 8
    .line 9
    invoke-static {v1, v0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP(FF)F

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    :goto_0
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->fontSize:I

    .line 19
    .line 20
    if-lez p0, :cond_1

    .line 21
    .line 22
    int-to-float p0, p0

    .line 23
    div-float/2addr v0, p0

    .line 24
    return v0

    .line 25
    :cond_1
    const-string v0, "FontSize should be a positive value. Current value: "

    .line 26
    .line 27
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    return p0
.end method

.method public final getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxFontSizeMultiplier()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
.end method

.method public final getNumberOfLines()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->numberOfLines:I

    .line 2
    .line 3
    return p0
.end method

.method public final getOpacity()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->opacity:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->role:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextDecorationColor$ReactAndroid()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textDecorationColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTextDecorationStyle$ReactAndroid()Lcom/facebook/react/views/text/TextDecorationStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textDecorationStyle:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextEffects$ReactAndroid()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textEffects:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextShadowColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTextShadowOffsetDx()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowOffsetDx:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTextShadowOffsetDy()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowOffsetDy:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTextShadowRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textShadowRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTextTransform$ReactAndroid()Lcom/facebook/react/views/text/TextTransform;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isBackgroundColorSet()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isBackgroundColorSet:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isColorSet()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isColorSet:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isLetterSpacingSet$ReactAndroid()Z
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->letterSpacingInput:F

    .line 2
    .line 3
    invoke-static {p0}, Ljava/lang/Float;->isNaN(F)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    xor-int/lit8 p0, p0, 0x1

    .line 8
    .line 9
    return p0
.end method

.method public final isLineThroughTextDecorationSet()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isLineThroughTextDecorationSet:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isUnderlineTextDecorationSet()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextAttributeProps;->isUnderlineTextDecorationSet:Z

    .line 2
    .line 3
    return p0
.end method

.method public final setTextTransform$ReactAndroid(Lcom/facebook/react/views/text/TextTransform;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/text/TextAttributeProps;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 5
    .line 6
    return-void
.end method
