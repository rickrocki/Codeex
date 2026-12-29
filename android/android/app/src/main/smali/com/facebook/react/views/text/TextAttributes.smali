.class public final Lcom/facebook/react/views/text/TextAttributes;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/TextAttributes$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/text/TextAttributes$Companion;

.field public static final DEFAULT_MAX_FONT_SIZE_MULTIPLIER:F


# instance fields
.field private allowFontScaling:Z

.field private fontSize:F

.field private heightOfTallestInlineViewOrImage:F

.field private letterSpacing:F

.field private lineHeight:F

.field private maxFontSizeMultiplier:F

.field public textTransform:Lcom/facebook/react/views/text/TextTransform;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/TextAttributes$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/TextAttributes$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/TextAttributes;->Companion:Lcom/facebook/react/views/text/TextAttributes$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 6
    .line 7
    const/high16 v0, 0x7fc00000    # Float.NaN

    .line 8
    .line 9
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 10
    .line 11
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 12
    .line 13
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 14
    .line 15
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 16
    .line 17
    sget-object v1, Lcom/facebook/react/views/text/TextTransform;->UNSET:Lcom/facebook/react/views/text/TextTransform;

    .line 18
    .line 19
    iput-object v1, p0, Lcom/facebook/react/views/text/TextAttributes;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 20
    .line 21
    iput v0, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final applyChild(Lcom/facebook/react/views/text/TextAttributes;)Lcom/facebook/react/views/text/TextAttributes;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/facebook/react/views/text/TextAttributes;

    .line 5
    .line 6
    invoke-direct {v0}, Lcom/facebook/react/views/text/TextAttributes;-><init>()V

    .line 7
    .line 8
    .line 9
    iget-boolean v1, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 10
    .line 11
    iput-boolean v1, v0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 12
    .line 13
    iget v1, p1, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 14
    .line 15
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_0

    .line 20
    .line 21
    move-object v1, p1

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move-object v1, p0

    .line 24
    :goto_0
    iget v1, v1, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 25
    .line 26
    iput v1, v0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 27
    .line 28
    iget v1, p1, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 29
    .line 30
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-nez v1, :cond_1

    .line 35
    .line 36
    move-object v1, p1

    .line 37
    goto :goto_1

    .line 38
    :cond_1
    move-object v1, p0

    .line 39
    :goto_1
    iget v1, v1, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 40
    .line 41
    iput v1, v0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 42
    .line 43
    iget v1, p1, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 44
    .line 45
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    if-nez v1, :cond_2

    .line 50
    .line 51
    move-object v1, p1

    .line 52
    goto :goto_2

    .line 53
    :cond_2
    move-object v1, p0

    .line 54
    :goto_2
    iget v1, v1, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 55
    .line 56
    iput v1, v0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 57
    .line 58
    iget v1, p1, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 59
    .line 60
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    if-nez v1, :cond_3

    .line 65
    .line 66
    move-object v1, p1

    .line 67
    goto :goto_3

    .line 68
    :cond_3
    move-object v1, p0

    .line 69
    :goto_3
    iget v1, v1, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 70
    .line 71
    invoke-virtual {v0, v1}, Lcom/facebook/react/views/text/TextAttributes;->setMaxFontSizeMultiplier(F)V

    .line 72
    .line 73
    .line 74
    iget v1, p1, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 75
    .line 76
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    if-nez v1, :cond_4

    .line 81
    .line 82
    move-object v1, p1

    .line 83
    goto :goto_4

    .line 84
    :cond_4
    move-object v1, p0

    .line 85
    :goto_4
    iget v1, v1, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 86
    .line 87
    iput v1, v0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 88
    .line 89
    iget-object p1, p1, Lcom/facebook/react/views/text/TextAttributes;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 90
    .line 91
    sget-object v1, Lcom/facebook/react/views/text/TextTransform;->UNSET:Lcom/facebook/react/views/text/TextTransform;

    .line 92
    .line 93
    if-ne p1, v1, :cond_5

    .line 94
    .line 95
    iget-object p1, p0, Lcom/facebook/react/views/text/TextAttributes;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 96
    .line 97
    :cond_5
    iput-object p1, v0, Lcom/facebook/react/views/text/TextAttributes;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 98
    .line 99
    return-object v0
.end method

.method public final getAllowFontScaling()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEffectiveFontSize()I
    .locals 2

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/high16 v0, 0x41600000    # 14.0f

    .line 13
    .line 14
    :goto_0
    iget-boolean v1, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 15
    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveMaxFontSizeMultiplier()F

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    invoke-static {v0, p0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP(FF)F

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    float-to-double v0, p0

    .line 27
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide v0

    .line 31
    :goto_1
    double-to-int p0, v0

    .line 32
    return p0

    .line 33
    :cond_1
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    float-to-double v0, p0

    .line 38
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 39
    .line 40
    .line 41
    move-result-wide v0

    .line 42
    goto :goto_1
.end method

.method public final getEffectiveLetterSpacing()F
    .locals 2

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const/high16 p0, 0x7fc00000    # Float.NaN

    .line 10
    .line 11
    return p0

    .line 12
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 13
    .line 14
    iget v1, p0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveMaxFontSizeMultiplier()F

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-static {v1, v0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP(FF)F

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    goto :goto_0

    .line 27
    :cond_1
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    :goto_0
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveFontSize()I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    int-to-float p0, p0

    .line 36
    div-float/2addr v0, p0

    .line 37
    return v0
.end method

.method public final getEffectiveLineHeight()F
    .locals 2

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const/high16 p0, 0x7fc00000    # Float.NaN

    .line 10
    .line 11
    return p0

    .line 12
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 13
    .line 14
    iget v1, p0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveMaxFontSizeMultiplier()F

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-static {v1, v0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP(FF)F

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    goto :goto_0

    .line 27
    :cond_1
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    :goto_0
    iget v1, p0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 32
    .line 33
    invoke-static {v1}, Ljava/lang/Float;->isNaN(F)Z

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    if-nez v1, :cond_2

    .line 38
    .line 39
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 40
    .line 41
    cmpl-float v1, p0, v0

    .line 42
    .line 43
    if-lez v1, :cond_2

    .line 44
    .line 45
    return p0

    .line 46
    :cond_2
    return v0
.end method

.method public final getEffectiveMaxFontSizeMultiplier()F
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 10
    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return p0
.end method

.method public final getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getHeightOfTallestInlineViewOrImage()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLetterSpacing()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxFontSizeMultiplier()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
.end method

.method public final setAllowFontScaling(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setFontSize(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 2
    .line 3
    return-void
.end method

.method public final setHeightOfTallestInlineViewOrImage(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 2
    .line 3
    return-void
.end method

.method public final setLetterSpacing(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 2
    .line 3
    return-void
.end method

.method public final setLineHeight(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 2
    .line 3
    return-void
.end method

.method public final setMaxFontSizeMultiplier(F)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    cmpg-float v0, p1, v0

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    const/high16 v0, 0x3f800000    # 1.0f

    .line 7
    .line 8
    cmpg-float v0, p1, v0

    .line 9
    .line 10
    if-gez v0, :cond_0

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    const-string p1, "ReactNative"

    .line 19
    .line 20
    const-string v0, "maxFontSizeMultiplier must be NaN, 0, or >= 1"

    .line 21
    .line 22
    invoke-static {p1, v0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/high16 p1, 0x7fc00000    # Float.NaN

    .line 26
    .line 27
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    iput p1, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 31
    .line 32
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 12

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/text/TextAttributes;->allowFontScaling:Z

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/views/text/TextAttributes;->fontSize:F

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveFontSize()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    iget v3, p0, Lcom/facebook/react/views/text/TextAttributes;->heightOfTallestInlineViewOrImage:F

    .line 10
    .line 11
    iget v4, p0, Lcom/facebook/react/views/text/TextAttributes;->letterSpacing:F

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLetterSpacing()F

    .line 14
    .line 15
    .line 16
    move-result v5

    .line 17
    iget v6, p0, Lcom/facebook/react/views/text/TextAttributes;->lineHeight:F

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLineHeight()F

    .line 20
    .line 21
    .line 22
    move-result v7

    .line 23
    iget-object v8, p0, Lcom/facebook/react/views/text/TextAttributes;->textTransform:Lcom/facebook/react/views/text/TextTransform;

    .line 24
    .line 25
    iget v9, p0, Lcom/facebook/react/views/text/TextAttributes;->maxFontSizeMultiplier:F

    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveMaxFontSizeMultiplier()F

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    new-instance v10, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    const-string v11, "\n        TextAttributes {\n          getAllowFontScaling(): "

    .line 34
    .line 35
    invoke-direct {v10, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string v0, "\n          getFontSize(): "

    .line 42
    .line 43
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v10, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v0, "\n          getEffectiveFontSize(): "

    .line 50
    .line 51
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v10, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v0, "\n          getHeightOfTallestInlineViewOrImage(): "

    .line 58
    .line 59
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v10, v3}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string v0, "\n          getLetterSpacing(): "

    .line 66
    .line 67
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string v0, "\n          getEffectiveLetterSpacing(): "

    .line 71
    .line 72
    const-string v1, "\n          getLineHeight(): "

    .line 73
    .line 74
    invoke-static {v10, v4, v0, v5, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 75
    .line 76
    .line 77
    const-string v0, "\n          getEffectiveLineHeight(): "

    .line 78
    .line 79
    const-string v1, "\n          getTextTransform(): "

    .line 80
    .line 81
    invoke-static {v10, v6, v0, v7, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {v10, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string v0, "\n          getMaxFontSizeMultiplier(): "

    .line 88
    .line 89
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v10, v9}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string v0, "\n          getEffectiveMaxFontSizeMultiplier(): "

    .line 96
    .line 97
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v10, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    const-string p0, "\n        }\n      "

    .line 104
    .line 105
    invoke-virtual {v10, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    invoke-static {p0}, Lsq2;->d(Ljava/lang/String;)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    return-object p0
.end method
