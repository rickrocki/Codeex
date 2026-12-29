.class public final Lcom/swmansion/enriched/markdown/MeasurementStore;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;,
        Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;,
        Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

.field private static final TAG:Ljava/lang/String; = "MeasurementStore"

.field private static final breakStrategies:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final data:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;",
            ">;"
        }
    .end annotation
.end field

.field private static final ellipsizeModeByViewId:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final fontScalingSettings:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;",
            ">;"
        }
    .end annotation
.end field

.field private static volatile lastKnownFontScale:F

.field private static final measurePaint:Landroid/text/TextPaint;

.field private static final measureRenderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

.field private static final numberOfLinesByViewId:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private static final slotMeasurer:Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;

.field private static final wrappedCodeBlocks:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;>;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 7
    .line 8
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 14
    .line 15
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->fontScalingSettings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 21
    .line 22
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 23
    .line 24
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 25
    .line 26
    .line 27
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->breakStrategies:Ljava/util/concurrent/ConcurrentHashMap;

    .line 28
    .line 29
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 30
    .line 31
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 32
    .line 33
    .line 34
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->numberOfLinesByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 35
    .line 36
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 39
    .line 40
    .line 41
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->ellipsizeModeByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 42
    .line 43
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 44
    .line 45
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 46
    .line 47
    .line 48
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->wrappedCodeBlocks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 49
    .line 50
    new-instance v0, Landroid/text/TextPaint;

    .line 51
    .line 52
    const/4 v1, 0x1

    .line 53
    invoke-direct {v0, v1}, Landroid/text/TextPaint;-><init>(I)V

    .line 54
    .line 55
    .line 56
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->measurePaint:Landroid/text/TextPaint;

    .line 57
    .line 58
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 59
    .line 60
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;-><init>()V

    .line 61
    .line 62
    .line 63
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureRenderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 64
    .line 65
    new-instance v0, Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;

    .line 66
    .line 67
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;-><init>()V

    .line 68
    .line 69
    .line 70
    sput-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->slotMeasurer:Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;

    .line 71
    .line 72
    const/high16 v0, 0x3f800000    # 1.0f

    .line 73
    .line 74
    sput v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->lastKnownFontScale:F

    .line 75
    .line 76
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Ljava/util/HashMap;I)F
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureAndCacheSplit$lambda$1(Ljava/util/HashMap;I)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$nativeDiscardBlockSlotFrames()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/MeasurementStore;->nativeDiscardBlockSlotFrames()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$nativeMeasureBlockSlot(Ljava/lang/String;FFF)F
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/MeasurementStore;->nativeMeasureBlockSlot(Ljava/lang/String;FFF)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final applyLineLimit(Landroid/text/StaticLayout$Builder;Ljava/lang/Integer;)V
    .locals 1

    .line 1
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveMaxLines(Ljava/lang/Integer;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Landroid/text/StaticLayout$Builder;->setMaxLines(I)Landroid/text/StaticLayout$Builder;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveEllipsize(Ljava/lang/Integer;)Landroid/text/TextUtils$TruncateAt;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p1, p0}, Landroid/text/StaticLayout$Builder;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)Landroid/text/StaticLayout$Builder;

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method private final buildMeasureLayout(Ljava/lang/CharSequence;Landroid/text/TextPaint;ILjava/lang/Integer;)Landroid/text/StaticLayout;
    .locals 2

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-static {p1, v1, v0, p2, p3}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1, v1}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    const/4 p2, 0x0

    .line 15
    const/high16 p3, 0x3f800000    # 1.0f

    .line 16
    .line 17
    invoke-virtual {p1, p2, p3}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-direct {p0, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveBreakStrategy(Ljava/lang/Integer;)I

    .line 25
    .line 26
    .line 27
    move-result p2

    .line 28
    invoke-virtual {p1, p2}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 29
    .line 30
    .line 31
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 32
    .line 33
    const/16 p3, 0x1c

    .line 34
    .line 35
    if-lt p2, p3, :cond_0

    .line 36
    .line 37
    invoke-static {p1}, Ljk;->s(Landroid/text/StaticLayout$Builder;)V

    .line 38
    .line 39
    .line 40
    :cond_0
    sget-object p2, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;

    .line 41
    .line 42
    invoke-virtual {p2, p1}, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->applyTo(Landroid/text/StaticLayout$Builder;)V

    .line 43
    .line 44
    .line 45
    invoke-direct {p0, p1, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->applyLineLimit(Landroid/text/StaticLayout$Builder;Ljava/lang/Integer;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p1}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    return-object p0
.end method

.method private final checkAndUpdateFontScale(Landroid/content/Context;ZF)F
    .locals 0

    .line 1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 2
    .line 3
    if-nez p2, :cond_1

    .line 4
    .line 5
    sget p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->lastKnownFontScale:F

    .line 6
    .line 7
    cmpg-float p1, p1, p0

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    sput p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->lastKnownFontScale:F

    .line 12
    .line 13
    sget-object p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 16
    .line 17
    .line 18
    :cond_0
    return p0

    .line 19
    :cond_1
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    iget p1, p1, Landroid/content/res/Configuration;->fontScale:F

    .line 28
    .line 29
    cmpl-float p0, p3, p0

    .line 30
    .line 31
    if-ltz p0, :cond_2

    .line 32
    .line 33
    cmpl-float p0, p1, p3

    .line 34
    .line 35
    if-gtz p0, :cond_3

    .line 36
    .line 37
    :cond_2
    move p3, p1

    .line 38
    :cond_3
    sget p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->lastKnownFontScale:F

    .line 39
    .line 40
    cmpg-float p0, p3, p0

    .line 41
    .line 42
    if-eqz p0, :cond_4

    .line 43
    .line 44
    sput p3, Lcom/swmansion/enriched/markdown/MeasurementStore;->lastKnownFontScale:F

    .line 45
    .line 46
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 47
    .line 48
    invoke-virtual {p0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 49
    .line 50
    .line 51
    :cond_4
    return p3
.end method

.method private final computePropsHash(Lcom/facebook/react/bridge/ReadableMap;ZFF)I
    .locals 8

    .line 1
    const-string v0, "markdown"

    .line 2
    .line 3
    const-string v1, ""

    .line 4
    .line 5
    invoke-static {p1, v0, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v3

    .line 9
    move-object v2, p0

    .line 10
    move-object v4, p1

    .line 11
    move v5, p2

    .line 12
    move v6, p3

    .line 13
    move v7, p4

    .line 14
    invoke-direct/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/MeasurementStore;->computePropsHashForMarkdown(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;ZFF)I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0
.end method

.method private final computePropsHashForMarkdown(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;ZFF)I
    .locals 7

    .line 1
    const-string p0, "markdownStyle"

    .line 2
    .line 3
    invoke-static {p2, p0}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string v0, "md4cFlags"

    .line 8
    .line 9
    invoke-static {p2, v0}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const-string v1, "allowTrailingMargin"

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-static {p2, v1, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    const-string v3, "imageRequestHeaders"

    .line 21
    .line 22
    invoke-static {p2, v3}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    invoke-static {v3}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageRequestHeaders(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    const-string v4, "imageSources"

    .line 31
    .line 32
    invoke-static {p2, v4}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 33
    .line 34
    .line 35
    move-result-object v4

    .line 36
    invoke-static {v4}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageSources(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    const-string v5, "linkPillContent"

    .line 41
    .line 42
    invoke-static {p2, v5}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseLinkPillContent(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 51
    .line 52
    .line 53
    move-result p1

    .line 54
    const/16 v6, 0x1f

    .line 55
    .line 56
    mul-int/2addr p1, v6

    .line 57
    if-eqz p0, :cond_0

    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    goto :goto_0

    .line 64
    :cond_0
    move p0, v2

    .line 65
    :goto_0
    add-int/2addr p1, p0

    .line 66
    mul-int/2addr p1, v6

    .line 67
    if-eqz v0, :cond_1

    .line 68
    .line 69
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    goto :goto_1

    .line 74
    :cond_1
    move p0, v2

    .line 75
    :goto_1
    add-int/2addr p1, p0

    .line 76
    mul-int/2addr p1, v6

    .line 77
    const-string p0, "linkRecognition"

    .line 78
    .line 79
    invoke-static {p2, p0}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;->parseLinkRecognition(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->hashCode()I

    .line 88
    .line 89
    .line 90
    move-result p0

    .line 91
    add-int/2addr p0, p1

    .line 92
    mul-int/2addr p0, v6

    .line 93
    invoke-static {p4}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 94
    .line 95
    .line 96
    move-result p1

    .line 97
    add-int/2addr p1, p0

    .line 98
    mul-int/2addr p1, v6

    .line 99
    invoke-static {p1, v6, p3}, Les2;->c(IIZ)I

    .line 100
    .line 101
    .line 102
    move-result p0

    .line 103
    invoke-static {p5}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 104
    .line 105
    .line 106
    move-result p1

    .line 107
    add-int/2addr p1, p0

    .line 108
    mul-int/2addr p1, v6

    .line 109
    invoke-static {p1, v6, v1}, Les2;->c(IIZ)I

    .line 110
    .line 111
    .line 112
    move-result p0

    .line 113
    invoke-static {v3, p0, v6}, Les2;->d(Ljava/util/Map;II)I

    .line 114
    .line 115
    .line 116
    move-result p0

    .line 117
    invoke-static {v4, p0, v6}, Les2;->d(Ljava/util/Map;II)I

    .line 118
    .line 119
    .line 120
    move-result p0

    .line 121
    invoke-static {v5, p0, v6}, Les2;->d(Ljava/util/Map;II)I

    .line 122
    .line 123
    .line 124
    move-result p0

    .line 125
    const-string p1, "numberOfLines"

    .line 126
    .line 127
    invoke-static {p2, p1, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getIntOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;I)I

    .line 128
    .line 129
    .line 130
    move-result p1

    .line 131
    add-int/2addr p1, p0

    .line 132
    mul-int/2addr p1, v6

    .line 133
    const-string p0, "ellipsizeMode"

    .line 134
    .line 135
    const-string p3, "tail"

    .line 136
    .line 137
    invoke-static {p2, p0, p3}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 142
    .line 143
    .line 144
    move-result p0

    .line 145
    add-int/2addr p0, p1

    .line 146
    return p0
.end method

.method private final createStaticLayout(Ljava/lang/CharSequence;FILjava/lang/Integer;)Landroid/text/StaticLayout;
    .locals 2

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->measurePaint:Landroid/text/TextPaint;

    .line 2
    .line 3
    invoke-virtual {p0, p2}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 4
    .line 5
    .line 6
    const/4 p2, 0x4

    .line 7
    const/4 v0, 0x0

    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-static {p1, p3, v1, p2, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 13
    .line 14
    .line 15
    move-result p2

    .line 16
    invoke-static {p1, v1, p2, p0, p3}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0, v1}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    const/4 p1, 0x0

    .line 25
    const/high16 p2, 0x3f800000    # 1.0f

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    sget-object p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 32
    .line 33
    invoke-direct {p1, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveBreakStrategy(Ljava/lang/Integer;)I

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    invoke-virtual {p0, p1}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 38
    .line 39
    .line 40
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 41
    .line 42
    const/16 p2, 0x1c

    .line 43
    .line 44
    if-lt p1, p2, :cond_0

    .line 45
    .line 46
    invoke-static {p0}, Ljk;->s(Landroid/text/StaticLayout$Builder;)V

    .line 47
    .line 48
    .line 49
    :cond_0
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    return-object p0
.end method

.method private final estimateMathFallback(Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const v0, 0x3fb33333    # 1.4f

    .line 6
    .line 7
    .line 8
    mul-float/2addr p0, v0

    .line 9
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getLatex()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    int-to-float v2, v2

    .line 24
    mul-float/2addr v1, v2

    .line 25
    const/high16 v2, 0x3f000000    # 0.5f

    .line 26
    .line 27
    mul-float/2addr v1, v2

    .line 28
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;->getFontSize()F

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    const/high16 v3, 0x41a00000    # 20.0f

    .line 37
    .line 38
    mul-float/2addr p1, v3

    .line 39
    invoke-static {v1, v2, p1}, Lhw3;->b(FFF)F

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    float-to-int p1, p1

    .line 44
    const v1, 0x3f333333    # 0.7f

    .line 45
    .line 46
    .line 47
    mul-float/2addr v1, p0

    .line 48
    const v2, 0x3e99999a    # 0.3f

    .line 49
    .line 50
    .line 51
    mul-float/2addr p0, v2

    .line 52
    invoke-direct {v0, p1, v1, p0}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;-><init>(IFF)V

    .line 53
    .line 54
    .line 55
    return-object v0
.end method

.method private final getInitialFontSize(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZFF)F
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    const-string p0, "paragraph"

    .line 4
    .line 5
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const-string p1, "fontSize"

    .line 12
    .line 13
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 14
    .line 15
    .line 16
    move-result-wide p0

    .line 17
    double-to-float p0, p0

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    const/high16 p0, 0x41800000    # 16.0f

    .line 20
    .line 21
    :goto_0
    invoke-virtual {p2}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    iget p1, p1, Landroid/util/DisplayMetrics;->density:F

    .line 30
    .line 31
    if-nez p3, :cond_1

    .line 32
    .line 33
    mul-float/2addr p0, p1

    .line 34
    float-to-double p0, p0

    .line 35
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 36
    .line 37
    .line 38
    move-result-wide p0

    .line 39
    :goto_1
    double-to-float p0, p0

    .line 40
    return p0

    .line 41
    :cond_1
    const/high16 p2, 0x3f800000    # 1.0f

    .line 42
    .line 43
    cmpl-float p2, p5, p2

    .line 44
    .line 45
    if-ltz p2, :cond_2

    .line 46
    .line 47
    cmpl-float p2, p4, p5

    .line 48
    .line 49
    if-lez p2, :cond_2

    .line 50
    .line 51
    move p4, p5

    .line 52
    :cond_2
    mul-float/2addr p0, p4

    .line 53
    mul-float/2addr p0, p1

    .line 54
    float-to-double p0, p0

    .line 55
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 56
    .line 57
    .line 58
    move-result-wide p0

    .line 59
    goto :goto_1
.end method

.method public static synthetic getMeasureById$default(Lcom/swmansion/enriched/markdown/MeasurementStore;Landroid/content/Context;Ljava/lang/Integer;FLuc3;FLuc3;Lcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;ILjava/lang/Object;)J
    .locals 12

    .line 1
    move/from16 v0, p10

    .line 2
    .line 3
    and-int/lit16 v1, v0, 0x80

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    move v10, v1

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move/from16 v10, p8

    .line 11
    .line 12
    :goto_0
    and-int/lit16 v0, v0, 0x100

    .line 13
    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    sget-object v0, Lvk0;->W:Lvk0;

    .line 17
    .line 18
    move-object v11, v0

    .line 19
    :goto_1
    move-object v2, p0

    .line 20
    move-object v3, p1

    .line 21
    move-object v4, p2

    .line 22
    move v5, p3

    .line 23
    move-object/from16 v6, p4

    .line 24
    .line 25
    move/from16 v7, p5

    .line 26
    .line 27
    move-object/from16 v8, p6

    .line 28
    .line 29
    move-object/from16 v9, p7

    .line 30
    .line 31
    goto :goto_2

    .line 32
    :cond_1
    move-object/from16 v11, p9

    .line 33
    .line 34
    goto :goto_1

    .line 35
    :goto_2
    invoke-virtual/range {v2 .. v11}, Lcom/swmansion/enriched/markdown/MeasurementStore;->getMeasureById(Landroid/content/Context;Ljava/lang/Integer;FLuc3;FLuc3;Lcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;)J

    .line 36
    .line 37
    .line 38
    move-result-wide p0

    .line 39
    return-wide p0
.end method

.method private final getMeasureByIdInternal(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;)J
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/Integer;",
            "F",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Z",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)J"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p2, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveFontScalingSettings(Ljava/lang/Integer;Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->component1()Z

    .line 6
    .line 7
    .line 8
    move-result v6

    .line 9
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->component2()F

    .line 10
    .line 11
    .line 12
    move-result v8

    .line 13
    invoke-direct {p0, p1, v6, v8}, Lcom/swmansion/enriched/markdown/MeasurementStore;->checkAndUpdateFontScale(Landroid/content/Context;ZF)F

    .line 14
    .line 15
    .line 16
    move-result v7

    .line 17
    if-eqz p5, :cond_0

    .line 18
    .line 19
    move-object v1, p0

    .line 20
    move-object v2, p1

    .line 21
    move-object v3, p2

    .line 22
    move v4, p3

    .line 23
    move-object v5, p4

    .line 24
    move-object/from16 v9, p6

    .line 25
    .line 26
    invoke-direct/range {v1 .. v9}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureAndCacheSplit(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFFLjava/util/List;)J

    .line 27
    .line 28
    .line 29
    move-result-wide p0

    .line 30
    return-wide p0

    .line 31
    :cond_0
    if-eqz p2, :cond_4

    .line 32
    .line 33
    sget-object p5, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 34
    .line 35
    invoke-virtual {p5, p2}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    check-cast v0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 40
    .line 41
    if-nez v0, :cond_1

    .line 42
    .line 43
    move-object v1, p0

    .line 44
    move-object v2, p1

    .line 45
    move-object v3, p2

    .line 46
    move v4, p3

    .line 47
    move-object v5, p4

    .line 48
    invoke-direct/range {v1 .. v8}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureAndCache(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFF)J

    .line 49
    .line 50
    .line 51
    move-result-wide p0

    .line 52
    return-wide p0

    .line 53
    :cond_1
    invoke-direct {p0, p4, v6, v7, v8}, Lcom/swmansion/enriched/markdown/MeasurementStore;->computePropsHash(Lcom/facebook/react/bridge/ReadableMap;ZFF)I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getMarkdownHash()I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    if-eq v3, v2, :cond_2

    .line 62
    .line 63
    move-object v1, p0

    .line 64
    move-object v2, p1

    .line 65
    move-object v3, p2

    .line 66
    move v4, p3

    .line 67
    move-object v5, p4

    .line 68
    invoke-direct/range {v1 .. v8}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureAndCache(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFF)J

    .line 69
    .line 70
    .line 71
    move-result-wide p0

    .line 72
    return-wide p0

    .line 73
    :cond_2
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedWidth()F

    .line 74
    .line 75
    .line 76
    move-result p4

    .line 77
    cmpg-float p4, p4, p3

    .line 78
    .line 79
    if-eqz p4, :cond_3

    .line 80
    .line 81
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getSpannable()Ljava/lang/CharSequence;

    .line 82
    .line 83
    .line 84
    move-result-object p4

    .line 85
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getPaintParams()Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    invoke-direct {p0, p3, p4, v2, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measure(FLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;Ljava/lang/Integer;)J

    .line 90
    .line 91
    .line 92
    move-result-wide v2

    .line 93
    const/16 v7, 0x1c

    .line 94
    .line 95
    const/4 v8, 0x0

    .line 96
    const/4 v4, 0x0

    .line 97
    const/4 v5, 0x0

    .line 98
    const/4 v6, 0x0

    .line 99
    move v1, p3

    .line 100
    invoke-static/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->copy$default(Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;IILjava/lang/Object;)Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    invoke-interface {p5, p2, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    return-wide v2

    .line 108
    :cond_3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedSize()J

    .line 109
    .line 110
    .line 111
    move-result-wide p0

    .line 112
    return-wide p0

    .line 113
    :cond_4
    const/4 v3, 0x0

    .line 114
    move-object v1, p0

    .line 115
    move-object v2, p1

    .line 116
    move v4, p3

    .line 117
    move-object v5, p4

    .line 118
    invoke-direct/range {v1 .. v8}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureAndCache(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFF)J

    .line 119
    .line 120
    .line 121
    move-result-wide p0

    .line 122
    return-wide p0
.end method

.method private final hasContentAfter(Ljava/lang/CharSequence;I)Z
    .locals 3

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-lt p2, p0, :cond_0

    .line 7
    .line 8
    return v0

    .line 9
    :cond_0
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    const/16 v1, 0xa

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    if-ne p0, v1, :cond_3

    .line 17
    .line 18
    add-int/2addr p2, v2

    .line 19
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-lt p2, p0, :cond_1

    .line 24
    .line 25
    return v0

    .line 26
    :cond_1
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    if-eq p0, v1, :cond_2

    .line 31
    .line 32
    return v2

    .line 33
    :cond_2
    return v0

    .line 34
    :cond_3
    return v2
.end method

.method private final md4cFlagsFromProps(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 13

    .line 1
    const-string p0, "md4cFlags"

    .line 2
    .line 3
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    new-instance v0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 8
    .line 9
    const-string p1, "underline"

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-static {p0, p1, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    const-string v2, "latexMath"

    .line 17
    .line 18
    const/4 v3, 0x1

    .line 19
    invoke-static {p0, v2, v3}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    const-string v4, "superscript"

    .line 24
    .line 25
    invoke-static {p0, v4, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    const-string v5, "subscript"

    .line 30
    .line 31
    invoke-static {p0, v5, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    const-string v6, "strikethrough"

    .line 36
    .line 37
    invoke-static {p0, v6, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 38
    .line 39
    .line 40
    move-result v6

    .line 41
    const-string v7, "highlight"

    .line 42
    .line 43
    invoke-static {p0, v7, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 44
    .line 45
    .line 46
    move-result v7

    .line 47
    const-string v8, "hardSoftBreaks"

    .line 48
    .line 49
    invoke-static {p0, v8, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 50
    .line 51
    .line 52
    move-result v8

    .line 53
    const-string v9, "preserveBlankLines"

    .line 54
    .line 55
    invoke-static {p0, v9, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 56
    .line 57
    .line 58
    move-result v9

    .line 59
    const-string v1, "admonitions"

    .line 60
    .line 61
    invoke-static {p0, v1, v3}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 62
    .line 63
    .line 64
    move-result v10

    .line 65
    const/16 v11, 0x40

    .line 66
    .line 67
    const/4 v12, 0x0

    .line 68
    move v3, v4

    .line 69
    move v4, v5

    .line 70
    move v5, v6

    .line 71
    move v6, v7

    .line 72
    const/4 v7, 0x0

    .line 73
    move v1, p1

    .line 74
    invoke-direct/range {v0 .. v12}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;-><init>(ZZZZZZZZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 75
    .line 76
    .line 77
    return-object v0
.end method

.method private final measure(FLjava/lang/CharSequence;Landroid/text/TextPaint;Ljava/lang/Integer;)J
    .locals 3

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    const-string p2, ""

    .line 4
    .line 5
    :cond_0
    float-to-double v0, p1

    .line 6
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    double-to-float p1, v0

    .line 11
    float-to-int p1, p1

    .line 12
    const/4 v0, 0x1

    .line 13
    if-ge p1, v0, :cond_1

    .line 14
    .line 15
    move p1, v0

    .line 16
    :cond_1
    const/4 v0, 0x4

    .line 17
    const/4 v1, 0x0

    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-static {p2, p1, v1, v0, v2}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    invoke-direct {p0, p2, p3, p1, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->buildMeasureLayout(Ljava/lang/CharSequence;Landroid/text/TextPaint;ILjava/lang/Integer;)Landroid/text/StaticLayout;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-direct {p0, p1, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->visibleLineCount(Landroid/text/StaticLayout;Ljava/lang/Integer;)I

    .line 27
    .line 28
    .line 29
    move-result p3

    .line 30
    invoke-direct {p0, p1, p3, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->truncatedHeight(Landroid/text/StaticLayout;ILjava/lang/CharSequence;)F

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    invoke-static {v1, p3}, Lhw3;->i(II)Lof1;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 39
    .line 40
    .line 41
    move-result-object p2

    .line 42
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 43
    .line 44
    .line 45
    move-result p3

    .line 46
    if-eqz p3, :cond_3

    .line 47
    .line 48
    move-object p3, p2

    .line 49
    check-cast p3, Lnf1;

    .line 50
    .line 51
    invoke-virtual {p3}, Lnf1;->nextInt()I

    .line 52
    .line 53
    .line 54
    move-result p4

    .line 55
    invoke-virtual {p1, p4}, Landroid/text/Layout;->getLineWidth(I)F

    .line 56
    .line 57
    .line 58
    move-result p4

    .line 59
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-eqz v0, :cond_2

    .line 64
    .line 65
    invoke-virtual {p3}, Lnf1;->nextInt()I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    invoke-virtual {p1, v0}, Landroid/text/Layout;->getLineWidth(I)F

    .line 70
    .line 71
    .line 72
    move-result v0

    .line 73
    invoke-static {p4, v0}, Ljava/lang/Math;->max(FF)F

    .line 74
    .line 75
    .line 76
    move-result p4

    .line 77
    goto :goto_0

    .line 78
    :cond_2
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 79
    .line 80
    .line 81
    move-result-object v2

    .line 82
    :cond_3
    if-eqz v2, :cond_4

    .line 83
    .line 84
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 85
    .line 86
    .line 87
    move-result p1

    .line 88
    goto :goto_1

    .line 89
    :cond_4
    const/4 p1, 0x0

    .line 90
    :goto_1
    float-to-double p1, p1

    .line 91
    invoke-static {p1, p2}, Ljava/lang/Math;->ceil(D)D

    .line 92
    .line 93
    .line 94
    move-result-wide p1

    .line 95
    double-to-float p1, p1

    .line 96
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 97
    .line 98
    .line 99
    move-result p1

    .line 100
    invoke-static {p0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 101
    .line 102
    .line 103
    move-result p0

    .line 104
    invoke-static {p1, p0}, Lb04;->c(FF)J

    .line 105
    .line 106
    .line 107
    move-result-wide p0

    .line 108
    return-wide p0
.end method

.method private final measure(FLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;Ljava/lang/Integer;)J
    .locals 2

    .line 109
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->measurePaint:Landroid/text/TextPaint;

    invoke-virtual {v0}, Landroid/graphics/Paint;->reset()V

    const/4 v1, 0x1

    .line 110
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 111
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;->getTypeface()Landroid/graphics/Typeface;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 112
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;->getFontSize()F

    move-result p3

    invoke-virtual {v0, p3}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 113
    invoke-direct {p0, p1, p2, v0, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measure(FLjava/lang/CharSequence;Landroid/text/TextPaint;Ljava/lang/Integer;)J

    move-result-wide p0

    return-wide p0
.end method

.method private final measureAndCache(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFF)J
    .locals 23

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v12, p2

    .line 4
    .line 5
    move-object/from16 v13, p4

    .line 6
    .line 7
    const-string v1, "markdown"

    .line 8
    .line 9
    const-string v2, ""

    .line 10
    .line 11
    invoke-static {v13, v1, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v6

    .line 15
    const-string v1, "markdownStyle"

    .line 16
    .line 17
    invoke-static {v13, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-direct {v0, v13}, Lcom/swmansion/enriched/markdown/MeasurementStore;->md4cFlagsFromProps(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 22
    .line 23
    .line 24
    move-result-object v7

    .line 25
    const-string v2, "isGFM"

    .line 26
    .line 27
    const/4 v14, 0x0

    .line 28
    invoke-static {v13, v2, v14}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 29
    .line 30
    .line 31
    move-result v8

    .line 32
    move-object/from16 v2, p1

    .line 33
    .line 34
    move/from16 v3, p5

    .line 35
    .line 36
    move/from16 v4, p6

    .line 37
    .line 38
    move/from16 v5, p7

    .line 39
    .line 40
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/MeasurementStore;->getInitialFontSize(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZFF)F

    .line 41
    .line 42
    .line 43
    move-result v15

    .line 44
    invoke-direct {v0, v13, v3, v4, v5}, Lcom/swmansion/enriched/markdown/MeasurementStore;->computePropsHash(Lcom/facebook/react/bridge/ReadableMap;ZFF)I

    .line 45
    .line 46
    .line 47
    move-result v22

    .line 48
    sget-object v2, Lcom/swmansion/enriched/markdown/MeasurementStore;->measurePaint:Landroid/text/TextPaint;

    .line 49
    .line 50
    invoke-virtual {v2, v15}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 51
    .line 52
    .line 53
    const-string v4, "imageRequestHeaders"

    .line 54
    .line 55
    invoke-static {v13, v4}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 56
    .line 57
    .line 58
    move-result-object v4

    .line 59
    invoke-static {v4}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageRequestHeaders(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 60
    .line 61
    .line 62
    move-result-object v4

    .line 63
    const-string v9, "linkRecognition"

    .line 64
    .line 65
    invoke-static {v13, v9}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 66
    .line 67
    .line 68
    move-result-object v9

    .line 69
    invoke-static {v9}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;->parseLinkRecognition(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 70
    .line 71
    .line 72
    move-result-object v9

    .line 73
    const-string v10, "linkPillContent"

    .line 74
    .line 75
    invoke-static {v13, v10}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 76
    .line 77
    .line 78
    move-result-object v10

    .line 79
    invoke-static {v10}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseLinkPillContent(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 80
    .line 81
    .line 82
    move-result-object v10

    .line 83
    move-object v11, v9

    .line 84
    move-object v9, v10

    .line 85
    invoke-virtual {v11}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getText()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 86
    .line 87
    .line 88
    move-result-object v10

    .line 89
    invoke-virtual {v11}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getInlineCode()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 90
    .line 91
    .line 92
    move-result-object v11

    .line 93
    move v14, v8

    .line 94
    move-object v8, v4

    .line 95
    move-object v4, v7

    .line 96
    move v7, v5

    .line 97
    move v5, v14

    .line 98
    move-object v14, v2

    .line 99
    move-object v2, v1

    .line 100
    move-object v1, v6

    .line 101
    move v6, v3

    .line 102
    move-object/from16 v3, p1

    .line 103
    .line 104
    invoke-direct/range {v0 .. v11}, Lcom/swmansion/enriched/markdown/MeasurementStore;->tryRenderMarkdown(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZZFLjava/util/Map;Ljava/util/Map;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)Landroid/text/Spannable;

    .line 105
    .line 106
    .line 107
    move-result-object v6

    .line 108
    if-eqz v6, :cond_0

    .line 109
    .line 110
    move-object/from16 v2, p1

    .line 111
    .line 112
    invoke-static {v6, v2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/SpannableExtensionsKt;->replaceMathSpansWithPlaceholders(Landroid/text/Spannable;Landroid/content/Context;)V

    .line 113
    .line 114
    .line 115
    move-object v1, v6

    .line 116
    :cond_0
    move/from16 v2, p3

    .line 117
    .line 118
    invoke-direct {v0, v2, v1, v14, v12}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureWithLayout(FLjava/lang/CharSequence;Landroid/text/TextPaint;Ljava/lang/Integer;)Li12;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    iget-object v0, v0, Li12;->W:Ljava/lang/Object;

    .line 123
    .line 124
    check-cast v0, Ljava/lang/Number;

    .line 125
    .line 126
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 127
    .line 128
    .line 129
    move-result-wide v3

    .line 130
    const-string v0, "allowTrailingMargin"

    .line 131
    .line 132
    const/4 v5, 0x0

    .line 133
    invoke-static {v13, v0, v5}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 134
    .line 135
    .line 136
    move-result v0

    .line 137
    if-eqz v0, :cond_1

    .line 138
    .line 139
    if-eqz v6, :cond_1

    .line 140
    .line 141
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureRenderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 142
    .line 143
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->getLastElementMarginBottom()F

    .line 144
    .line 145
    .line 146
    move-result v0

    .line 147
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    goto :goto_0

    .line 152
    :cond_1
    const/4 v0, 0x0

    .line 153
    :goto_0
    invoke-static {v3, v4}, Lb04;->b(J)F

    .line 154
    .line 155
    .line 156
    move-result v5

    .line 157
    const-wide v6, 0xffffffffL

    .line 158
    .line 159
    .line 160
    .line 161
    .line 162
    and-long/2addr v3, v6

    .line 163
    long-to-int v3, v3

    .line 164
    invoke-static {v3}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 165
    .line 166
    .line 167
    move-result v3

    .line 168
    add-float/2addr v3, v0

    .line 169
    invoke-static {v5, v3}, Lb04;->c(FF)J

    .line 170
    .line 171
    .line 172
    move-result-wide v18

    .line 173
    if-eqz v12, :cond_2

    .line 174
    .line 175
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 176
    .line 177
    new-instance v16, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 178
    .line 179
    new-instance v3, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 180
    .line 181
    sget-object v4, Landroid/graphics/Typeface;->DEFAULT:Landroid/graphics/Typeface;

    .line 182
    .line 183
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 184
    .line 185
    .line 186
    invoke-direct {v3, v4, v15}, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;-><init>(Landroid/graphics/Typeface;F)V

    .line 187
    .line 188
    .line 189
    move-object/from16 v20, v1

    .line 190
    .line 191
    move/from16 v17, v2

    .line 192
    .line 193
    move-object/from16 v21, v3

    .line 194
    .line 195
    invoke-direct/range {v16 .. v22}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;-><init>(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)V

    .line 196
    .line 197
    .line 198
    move-object/from16 v1, v16

    .line 199
    .line 200
    invoke-interface {v0, v12, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 201
    .line 202
    .line 203
    :cond_2
    return-wide v18
.end method

.method private final measureAndCacheSplit(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFFLjava/util/List;)J
    .locals 22
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/Integer;",
            "F",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "ZFF",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)J"
        }
    .end annotation

    .line 1
    move-object/from16 v11, p2

    .line 2
    .line 3
    move-object/from16 v3, p4

    .line 4
    .line 5
    const-string v0, "streamingAnimation"

    .line 6
    .line 7
    const/4 v12, 0x0

    .line 8
    invoke-static {v3, v0, v12}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const-string v1, "markdown"

    .line 13
    .line 14
    const-string v2, ""

    .line 15
    .line 16
    invoke-static {v3, v1, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    const-string v4, "streamingConfig"

    .line 21
    .line 22
    invoke-static {v3, v4}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 23
    .line 24
    .line 25
    move-result-object v4

    .line 26
    const-string v5, "hidden"

    .line 27
    .line 28
    if-eqz v0, :cond_0

    .line 29
    .line 30
    const-string v6, "tableMode"

    .line 31
    .line 32
    invoke-static {v4, v6, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v6

    .line 36
    invoke-static {v6, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v6

    .line 40
    if-eqz v6, :cond_0

    .line 41
    .line 42
    sget-object v6, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    sget-object v6, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 46
    .line 47
    :goto_0
    if-eqz v0, :cond_1

    .line 48
    .line 49
    const-string v7, "codeBlockMode"

    .line 50
    .line 51
    invoke-static {v4, v7, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v7

    .line 55
    invoke-static {v7, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v7

    .line 59
    if-eqz v7, :cond_1

    .line 60
    .line 61
    sget-object v7, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_1
    sget-object v7, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 65
    .line 66
    :goto_1
    if-eqz v0, :cond_2

    .line 67
    .line 68
    const-string v8, "mediaMode"

    .line 69
    .line 70
    invoke-static {v4, v8, v2}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v2

    .line 74
    invoke-static {v2, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result v2

    .line 78
    if-eqz v2, :cond_2

    .line 79
    .line 80
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_2
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 84
    .line 85
    :goto_2
    if-eqz v0, :cond_3

    .line 86
    .line 87
    sget-object v4, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;

    .line 88
    .line 89
    invoke-virtual {v4, v1, v6, v7, v2}, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->renderableMarkdownForStreaming(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;->getMarkdown()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    :cond_3
    move-object v2, v1

    .line 98
    const-string v1, "enableCodeBlockWrapToggle"

    .line 99
    .line 100
    const/4 v7, 0x1

    .line 101
    invoke-static {v3, v1, v7}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 102
    .line 103
    .line 104
    move-result v1

    .line 105
    sget-object v4, Lyk0;->W:Lyk0;

    .line 106
    .line 107
    if-eqz v1, :cond_4

    .line 108
    .line 109
    if-eqz v11, :cond_4

    .line 110
    .line 111
    invoke-virtual {v11}, Ljava/lang/Number;->intValue()I

    .line 112
    .line 113
    .line 114
    move-result v1

    .line 115
    sget-object v5, Lcom/swmansion/enriched/markdown/MeasurementStore;->wrappedCodeBlocks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 116
    .line 117
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    invoke-virtual {v5, v1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    check-cast v1, Ljava/util/Set;

    .line 126
    .line 127
    if-eqz v1, :cond_4

    .line 128
    .line 129
    move-object v13, v1

    .line 130
    goto :goto_3

    .line 131
    :cond_4
    move-object v13, v4

    .line 132
    :goto_3
    invoke-virtual/range {p1 .. p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 137
    .line 138
    .line 139
    move-result-object v1

    .line 140
    iget v8, v1, Landroid/util/DisplayMetrics;->density:F

    .line 141
    .line 142
    move-object/from16 v1, p0

    .line 143
    .line 144
    move/from16 v4, p5

    .line 145
    .line 146
    move/from16 v5, p6

    .line 147
    .line 148
    move/from16 v6, p7

    .line 149
    .line 150
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/MeasurementStore;->computePropsHashForMarkdown(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;ZFF)I

    .line 151
    .line 152
    .line 153
    move-result v9

    .line 154
    move-object v10, v2

    .line 155
    move-object v14, v3

    .line 156
    const/16 v2, 0x1f

    .line 157
    .line 158
    mul-int/2addr v9, v2

    .line 159
    invoke-static {v13}, Lp20;->P(Ljava/lang/Iterable;)Ljava/util/List;

    .line 160
    .line 161
    .line 162
    move-result-object v3

    .line 163
    invoke-virtual {v3}, Ljava/lang/Object;->hashCode()I

    .line 164
    .line 165
    .line 166
    move-result v3

    .line 167
    add-int/2addr v3, v9

    .line 168
    mul-int/2addr v3, v2

    .line 169
    invoke-static {v3, v2, v8}, Les2;->a(IIF)I

    .line 170
    .line 171
    .line 172
    move-result v2

    .line 173
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->hashCode()I

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    add-int v15, v3, v2

    .line 178
    .line 179
    if-eqz v0, :cond_5

    .line 180
    .line 181
    if-eqz v11, :cond_5

    .line 182
    .line 183
    invoke-interface/range {p8 .. p8}, Ljava/util/List;->isEmpty()Z

    .line 184
    .line 185
    .line 186
    move-result v0

    .line 187
    if-eqz v0, :cond_5

    .line 188
    .line 189
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 190
    .line 191
    invoke-virtual {v0, v11}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    check-cast v0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 196
    .line 197
    if-eqz v0, :cond_5

    .line 198
    .line 199
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedWidth()F

    .line 200
    .line 201
    .line 202
    move-result v2

    .line 203
    cmpg-float v2, v2, p3

    .line 204
    .line 205
    if-nez v2, :cond_5

    .line 206
    .line 207
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getMarkdownHash()I

    .line 208
    .line 209
    .line 210
    move-result v2

    .line 211
    if-ne v2, v15, :cond_5

    .line 212
    .line 213
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedSize()J

    .line 214
    .line 215
    .line 216
    move-result-wide v0

    .line 217
    return-wide v0

    .line 218
    :cond_5
    const-string v0, "markdownStyle"

    .line 219
    .line 220
    invoke-static {v14, v0}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 221
    .line 222
    .line 223
    move-result-object v2

    .line 224
    const/4 v0, 0x0

    .line 225
    if-nez v2, :cond_6

    .line 226
    .line 227
    invoke-static/range {p3 .. p3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 228
    .line 229
    .line 230
    move-result v1

    .line 231
    invoke-static {v1, v0}, Lb04;->c(FF)J

    .line 232
    .line 233
    .line 234
    move-result-wide v0

    .line 235
    return-wide v0

    .line 236
    :cond_6
    invoke-direct {v1, v14}, Lcom/swmansion/enriched/markdown/MeasurementStore;->md4cFlagsFromProps(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 237
    .line 238
    .line 239
    move-result-object v8

    .line 240
    const-string v3, "isGFM"

    .line 241
    .line 242
    invoke-static {v14, v3, v7}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 243
    .line 244
    .line 245
    move-result v9

    .line 246
    const-string v3, "allowTrailingMargin"

    .line 247
    .line 248
    invoke-static {v14, v3, v12}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getBooleanOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Z)Z

    .line 249
    .line 250
    .line 251
    move-result v16

    .line 252
    move-object/from16 v3, p1

    .line 253
    .line 254
    move/from16 v4, p5

    .line 255
    .line 256
    move/from16 v5, p6

    .line 257
    .line 258
    move/from16 v6, p7

    .line 259
    .line 260
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/MeasurementStore;->getInitialFontSize(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZFF)F

    .line 261
    .line 262
    .line 263
    move-result v17

    .line 264
    move-object v1, v3

    .line 265
    const-string v3, "linkRecognition"

    .line 266
    .line 267
    invoke-static {v14, v3}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getMapOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 268
    .line 269
    .line 270
    move-result-object v3

    .line 271
    invoke-static {v3}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;->parseLinkRecognition(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 272
    .line 273
    .line 274
    move-result-object v3

    .line 275
    const-string v4, "imageSources"

    .line 276
    .line 277
    invoke-static {v14, v4}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 278
    .line 279
    .line 280
    move-result-object v4

    .line 281
    invoke-static {v4}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageSources(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 282
    .line 283
    .line 284
    move-result-object v4

    .line 285
    :try_start_0
    sget-object v5, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 286
    .line 287
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->getShared()Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 288
    .line 289
    .line 290
    move-result-object v5

    .line 291
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getText()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 292
    .line 293
    .line 294
    move-result-object v6

    .line 295
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getInlineCode()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 296
    .line 297
    .line 298
    move-result-object v3

    .line 299
    invoke-static/range {p8 .. p8}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 300
    .line 301
    .line 302
    move-result-object v18

    .line 303
    invoke-interface {v4}, Ljava/util/Map;->isEmpty()Z

    .line 304
    .line 305
    .line 306
    move-result v19

    .line 307
    xor-int/lit8 v19, v19, 0x1

    .line 308
    .line 309
    move-object v7, v3

    .line 310
    move-object v12, v4

    .line 311
    move-object v4, v8

    .line 312
    move-object v3, v10

    .line 313
    move-object/from16 v8, v18

    .line 314
    .line 315
    move-object v10, v2

    .line 316
    move-object v2, v5

    .line 317
    move v5, v9

    .line 318
    move/from16 v9, v19

    .line 319
    .line 320
    invoke-virtual/range {v2 .. v9}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 321
    .line 322
    .line 323
    move-result-object v2

    .line 324
    if-nez v2, :cond_7

    .line 325
    .line 326
    invoke-static/range {p3 .. p3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 327
    .line 328
    .line 329
    move-result v2

    .line 330
    invoke-static {v2, v0}, Lb04;->c(FF)J

    .line 331
    .line 332
    .line 333
    move-result-wide v0

    .line 334
    return-wide v0

    .line 335
    :cond_7
    move-object v0, v2

    .line 336
    new-instance v2, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 337
    .line 338
    move/from16 v3, p5

    .line 339
    .line 340
    move/from16 v4, p7

    .line 341
    .line 342
    invoke-direct {v2, v10, v1, v3, v4}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V

    .line 343
    .line 344
    .line 345
    const-string v5, "imageRequestHeaders"

    .line 346
    .line 347
    invoke-static {v14, v5}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 348
    .line 349
    .line 350
    move-result-object v5

    .line 351
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageRequestHeaders(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 352
    .line 353
    .line 354
    move-result-object v5

    .line 355
    invoke-virtual {v2, v5}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 356
    .line 357
    .line 358
    invoke-virtual {v2, v12}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageSourceOverrides(Ljava/util/Map;)V

    .line 359
    .line 360
    .line 361
    const-string v5, "linkPillContent"

    .line 362
    .line 363
    invoke-static {v14, v5}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getArrayOrNull(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 364
    .line 365
    .line 366
    move-result-object v5

    .line 367
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseLinkPillContent(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 368
    .line 369
    .line 370
    move-result-object v5

    .line 371
    invoke-virtual {v2, v5}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 372
    .line 373
    .line 374
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/util/List;

    .line 375
    .line 376
    .line 377
    move-result-object v0

    .line 378
    move-object v1, v0

    .line 379
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 380
    .line 381
    const/16 v9, 0xe0

    .line 382
    .line 383
    const/4 v10, 0x0

    .line 384
    const/4 v4, 0x0

    .line 385
    const/4 v5, 0x0

    .line 386
    const/4 v6, 0x0

    .line 387
    const/4 v7, 0x0

    .line 388
    const/4 v8, 0x0

    .line 389
    move-object/from16 v12, p0

    .line 390
    .line 391
    move-object/from16 v3, p1

    .line 392
    .line 393
    :try_start_1
    invoke-static/range {v0 .. v10}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->render$default(Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;IILjava/lang/Object;)Ljava/util/List;

    .line 394
    .line 395
    .line 396
    move-result-object v1

    .line 397
    new-instance v0, Ljava/util/HashMap;

    .line 398
    .line 399
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 400
    .line 401
    .line 402
    new-instance v4, Ljava/util/ArrayList;

    .line 403
    .line 404
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 405
    .line 406
    .line 407
    new-instance v5, Ljava/util/ArrayList;

    .line 408
    .line 409
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 410
    .line 411
    .line 412
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 413
    .line 414
    .line 415
    move-result-object v6

    .line 416
    const/4 v7, 0x0

    .line 417
    :goto_4
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 418
    .line 419
    .line 420
    move-result v8

    .line 421
    if-eqz v8, :cond_9

    .line 422
    .line 423
    add-int/lit8 v8, v7, 0x1

    .line 424
    .line 425
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 426
    .line 427
    .line 428
    move-result-object v9

    .line 429
    check-cast v9, Lcom/swmansion/enriched/markdown/segments/RenderedSegment;

    .line 430
    .line 431
    instance-of v10, v9, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 432
    .line 433
    if-eqz v10, :cond_8

    .line 434
    .line 435
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 436
    .line 437
    .line 438
    move-result-object v7

    .line 439
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 440
    .line 441
    .line 442
    new-instance v7, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 443
    .line 444
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 445
    .line 446
    .line 447
    move-result-object v10

    .line 448
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getFontSize()F

    .line 449
    .line 450
    .line 451
    move-result v10

    .line 452
    check-cast v9, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 453
    .line 454
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;->getLatex()Ljava/lang/String;

    .line 455
    .line 456
    .line 457
    move-result-object v9

    .line 458
    move-object/from16 p8, v1

    .line 459
    .line 460
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/MathRenderMode;->Display:Lcom/swmansion/enriched/markdown/spans/MathRenderMode;

    .line 461
    .line 462
    invoke-direct {v7, v10, v9, v1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;-><init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;)V

    .line 463
    .line 464
    .line 465
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 466
    .line 467
    .line 468
    goto :goto_5

    .line 469
    :cond_8
    move-object/from16 p8, v1

    .line 470
    .line 471
    :goto_5
    move-object/from16 v1, p8

    .line 472
    .line 473
    move v7, v8

    .line 474
    goto :goto_4

    .line 475
    :cond_9
    move-object/from16 p8, v1

    .line 476
    .line 477
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 478
    .line 479
    .line 480
    move-result v1

    .line 481
    if-nez v1, :cond_a

    .line 482
    .line 483
    invoke-direct {v12, v3, v5}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureMathOnMainThread(Landroid/content/Context;Ljava/util/List;)Ljava/util/List;

    .line 484
    .line 485
    .line 486
    move-result-object v1

    .line 487
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 488
    .line 489
    .line 490
    move-result v5

    .line 491
    const/4 v6, 0x0

    .line 492
    :goto_6
    if-ge v6, v5, :cond_a

    .line 493
    .line 494
    invoke-interface {v1, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 495
    .line 496
    .line 497
    move-result-object v7

    .line 498
    check-cast v7, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 499
    .line 500
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 501
    .line 502
    .line 503
    move-result-object v8

    .line 504
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getAscent()F

    .line 505
    .line 506
    .line 507
    move-result v9

    .line 508
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/MathMetrics;->getDescent()F

    .line 509
    .line 510
    .line 511
    move-result v7

    .line 512
    add-float/2addr v9, v7

    .line 513
    float-to-double v9, v9

    .line 514
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 515
    .line 516
    .line 517
    move-result-wide v9

    .line 518
    double-to-float v7, v9

    .line 519
    float-to-int v7, v7

    .line 520
    int-to-float v7, v7

    .line 521
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 522
    .line 523
    .line 524
    move-result-object v9

    .line 525
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getPadding()F

    .line 526
    .line 527
    .line 528
    move-result v9

    .line 529
    const/high16 v10, 0x40000000    # 2.0f

    .line 530
    .line 531
    mul-float/2addr v9, v10

    .line 532
    add-float/2addr v9, v7

    .line 533
    invoke-static {v9}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 534
    .line 535
    .line 536
    move-result-object v7

    .line 537
    invoke-virtual {v0, v8, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 538
    .line 539
    .line 540
    add-int/lit8 v6, v6, 0x1

    .line 541
    .line 542
    goto :goto_6

    .line 543
    :cond_a
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;

    .line 544
    .line 545
    invoke-direct {v12, v11}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveBreakStrategy(Ljava/lang/Integer;)I

    .line 546
    .line 547
    .line 548
    move-result v6

    .line 549
    new-instance v8, Lj;

    .line 550
    .line 551
    const/16 v4, 0x14

    .line 552
    .line 553
    invoke-direct {v8, v0, v4}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 554
    .line 555
    .line 556
    new-instance v9, Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;

    .line 557
    .line 558
    invoke-direct {v9, v13}, Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;-><init>(Ljava/util/Set;)V

    .line 559
    .line 560
    .line 561
    sget-object v10, Lcom/swmansion/enriched/markdown/MeasurementStore;->slotMeasurer:Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;

    .line 562
    .line 563
    move/from16 v4, p3

    .line 564
    .line 565
    move-object v0, v1

    .line 566
    move/from16 v7, v16

    .line 567
    .line 568
    move/from16 v5, v17

    .line 569
    .line 570
    move-object/from16 v1, p8

    .line 571
    .line 572
    invoke-virtual/range {v0 .. v10}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->measureRootStack(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;

    .line 573
    .line 574
    .line 575
    move-result-object v0

    .line 576
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/StackMeasurement;->getHeightPx()F

    .line 577
    .line 578
    .line 579
    move-result v1

    .line 580
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/StackMeasurement;->getMaxContentWidthPx()F

    .line 581
    .line 582
    .line 583
    move-result v0

    .line 584
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 585
    .line 586
    .line 587
    move-result v1

    .line 588
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 589
    .line 590
    .line 591
    move-result v0

    .line 592
    invoke-static/range {p3 .. p3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 593
    .line 594
    .line 595
    move-result v2

    .line 596
    cmpl-float v3, v0, v2

    .line 597
    .line 598
    if-lez v3, :cond_b

    .line 599
    .line 600
    move v0, v2

    .line 601
    :cond_b
    invoke-static {v0, v1}, Lb04;->c(FF)J

    .line 602
    .line 603
    .line 604
    move-result-wide v17

    .line 605
    if-eqz v11, :cond_c

    .line 606
    .line 607
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 608
    .line 609
    move/from16 v21, v15

    .line 610
    .line 611
    new-instance v15, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 612
    .line 613
    new-instance v1, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 614
    .line 615
    sget-object v2, Landroid/graphics/Typeface;->DEFAULT:Landroid/graphics/Typeface;

    .line 616
    .line 617
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 618
    .line 619
    .line 620
    invoke-direct {v1, v2, v5}, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;-><init>(Landroid/graphics/Typeface;F)V

    .line 621
    .line 622
    .line 623
    const/16 v19, 0x0

    .line 624
    .line 625
    move/from16 v16, p3

    .line 626
    .line 627
    move-object/from16 v20, v1

    .line 628
    .line 629
    invoke-direct/range {v15 .. v21}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;-><init>(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)V

    .line 630
    .line 631
    .line 632
    invoke-interface {v0, v11, v15}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 633
    .line 634
    .line 635
    :cond_c
    return-wide v17

    .line 636
    :catch_0
    move-exception v0

    .line 637
    goto :goto_7

    .line 638
    :catch_1
    move-exception v0

    .line 639
    move-object/from16 v12, p0

    .line 640
    .line 641
    :goto_7
    sget-object v1, Lcom/swmansion/enriched/markdown/MeasurementStore;->slotMeasurer:Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;

    .line 642
    .line 643
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/MeasurementStore$slotMeasurer$1;->discard()V

    .line 644
    .line 645
    .line 646
    const-string v1, "MeasurementStore"

    .line 647
    .line 648
    const-string v2, "Split measurement failed, falling back without block renderers"

    .line 649
    .line 650
    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 651
    .line 652
    .line 653
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureAndCache(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZFF)J

    .line 654
    .line 655
    .line 656
    move-result-wide v0

    .line 657
    return-wide v0
.end method

.method private static final measureAndCacheSplit$lambda$1(Ljava/util/HashMap;I)F
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljava/lang/Float;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0

    .line 18
    :cond_0
    const/4 p0, 0x0

    .line 19
    return p0
.end method

.method private final measureLeakedTrailingMargin(Landroid/text/StaticLayout;ILjava/lang/CharSequence;)F
    .locals 5

    .line 1
    instance-of v0, p3, Landroid/text/Spanned;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    move-object v0, p3

    .line 7
    check-cast v0, Landroid/text/Spanned;

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move-object v0, v1

    .line 11
    :goto_0
    const/4 v2, 0x0

    .line 12
    if-nez v0, :cond_1

    .line 13
    .line 14
    return v2

    .line 15
    :cond_1
    invoke-virtual {p1, p2}, Landroid/text/StaticLayout;->getLineStart(I)I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineEnd(I)I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    if-le p1, v3, :cond_6

    .line 24
    .line 25
    const/4 p2, 0x1

    .line 26
    if-lt p1, p2, :cond_6

    .line 27
    .line 28
    add-int/lit8 p2, p1, -0x1

    .line 29
    .line 30
    invoke-interface {p3, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    const/16 v4, 0xa

    .line 35
    .line 36
    if-ne p2, v4, :cond_6

    .line 37
    .line 38
    invoke-direct {p0, p3, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->hasContentAfter(Ljava/lang/CharSequence;I)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-nez p0, :cond_2

    .line 43
    .line 44
    return v2

    .line 45
    :cond_2
    const-class p0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 46
    .line 47
    invoke-interface {v0, v3, p1, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    array-length p2, p0

    .line 55
    const/4 p3, 0x0

    .line 56
    :goto_1
    if-ge p3, p2, :cond_4

    .line 57
    .line 58
    aget-object v3, p0, p3

    .line 59
    .line 60
    move-object v4, v3

    .line 61
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 62
    .line 63
    invoke-interface {v0, v4}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 64
    .line 65
    .line 66
    move-result v4

    .line 67
    if-ne v4, p1, :cond_3

    .line 68
    .line 69
    move-object v1, v3

    .line 70
    goto :goto_2

    .line 71
    :cond_3
    add-int/lit8 p3, p3, 0x1

    .line 72
    .line 73
    goto :goto_1

    .line 74
    :cond_4
    :goto_2
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 75
    .line 76
    if-nez v1, :cond_5

    .line 77
    .line 78
    return v2

    .line 79
    :cond_5
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->getMarginBottom()F

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    float-to-int p0, p0

    .line 84
    int-to-float p0, p0

    .line 85
    return p0

    .line 86
    :cond_6
    return v2
.end method

.method private final measureMathOnMainThread(Landroid/content/Context;Ljava/util/List;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/MathMetrics;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-interface {p2}, Ljava/util/List;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/16 v0, 0xa

    .line 6
    .line 7
    if-eqz p0, :cond_1

    .line 8
    .line 9
    new-instance p0, Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-static {p2, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    invoke-direct {p0, p1}, Ljava/util/ArrayList;-><init>(I)V

    .line 16
    .line 17
    .line 18
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    if-eqz p2, :cond_0

    .line 27
    .line 28
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    check-cast p2, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 33
    .line 34
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 35
    .line 36
    invoke-direct {v0, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->estimateMathFallback(Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    invoke-interface {p0, p2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    return-object p0

    .line 45
    :cond_1
    :try_start_0
    const-class p0, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 46
    .line 47
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 48
    .line 49
    const-string v1, "measure"

    .line 50
    .line 51
    const-class v2, Landroid/content/Context;

    .line 52
    .line 53
    const-class v3, Ljava/util/List;

    .line 54
    .line 55
    filled-new-array {v2, v3}, [Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-virtual {p0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    filled-new-array {p1, p2}, [Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    const/4 v1, 0x0

    .line 68
    invoke-virtual {p0, v1, p1}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    check-cast p0, Ljava/util/List;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 76
    .line 77
    return-object p0

    .line 78
    :catch_0
    new-instance p0, Ljava/util/ArrayList;

    .line 79
    .line 80
    invoke-static {p2, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    invoke-direct {p0, p1}, Ljava/util/ArrayList;-><init>(I)V

    .line 85
    .line 86
    .line 87
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 92
    .line 93
    .line 94
    move-result p2

    .line 95
    if-eqz p2, :cond_2

    .line 96
    .line 97
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p2

    .line 101
    check-cast p2, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 102
    .line 103
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 104
    .line 105
    invoke-direct {v0, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->estimateMathFallback(Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;)Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 106
    .line 107
    .line 108
    move-result-object p2

    .line 109
    invoke-interface {p0, p2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 110
    .line 111
    .line 112
    goto :goto_1

    .line 113
    :cond_2
    return-object p0
.end method

.method private final measureWithLayout(FLjava/lang/CharSequence;Landroid/text/TextPaint;Ljava/lang/Integer;)Li12;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(F",
            "Ljava/lang/CharSequence;",
            "Landroid/text/TextPaint;",
            "Ljava/lang/Integer;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    const-string p2, ""

    .line 4
    .line 5
    :cond_0
    float-to-double v0, p1

    .line 6
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    double-to-float p1, v0

    .line 11
    float-to-int p1, p1

    .line 12
    const/4 v0, 0x1

    .line 13
    if-ge p1, v0, :cond_1

    .line 14
    .line 15
    move p1, v0

    .line 16
    :cond_1
    const/4 v0, 0x4

    .line 17
    const/4 v1, 0x0

    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-static {p2, p1, v1, v0, v2}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    invoke-direct {p0, p2, p3, p1, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->buildMeasureLayout(Ljava/lang/CharSequence;Landroid/text/TextPaint;ILjava/lang/Integer;)Landroid/text/StaticLayout;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-direct {p0, p1, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->visibleLineCount(Landroid/text/StaticLayout;Ljava/lang/Integer;)I

    .line 27
    .line 28
    .line 29
    move-result p3

    .line 30
    invoke-static {v1, p3}, Lhw3;->i(II)Lof1;

    .line 31
    .line 32
    .line 33
    move-result-object p4

    .line 34
    invoke-interface {p4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 35
    .line 36
    .line 37
    move-result-object p4

    .line 38
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-eqz v0, :cond_3

    .line 43
    .line 44
    move-object v0, p4

    .line 45
    check-cast v0, Lnf1;

    .line 46
    .line 47
    invoke-virtual {v0}, Lnf1;->nextInt()I

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    invoke-virtual {p1, v1}, Landroid/text/Layout;->getLineWidth(I)F

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    :goto_0
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-eqz v2, :cond_2

    .line 60
    .line 61
    invoke-virtual {v0}, Lnf1;->nextInt()I

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    invoke-virtual {p1, v2}, Landroid/text/Layout;->getLineWidth(I)F

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    invoke-static {v1, v2}, Ljava/lang/Math;->max(FF)F

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    goto :goto_0

    .line 74
    :cond_2
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    :cond_3
    if-eqz v2, :cond_4

    .line 79
    .line 80
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 81
    .line 82
    .line 83
    move-result p4

    .line 84
    goto :goto_1

    .line 85
    :cond_4
    const/4 p4, 0x0

    .line 86
    :goto_1
    float-to-double v0, p4

    .line 87
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 88
    .line 89
    .line 90
    move-result-wide v0

    .line 91
    double-to-float p4, v0

    .line 92
    invoke-static {p4}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 93
    .line 94
    .line 95
    move-result p4

    .line 96
    invoke-direct {p0, p1, p3, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->truncatedHeight(Landroid/text/StaticLayout;ILjava/lang/CharSequence;)F

    .line 97
    .line 98
    .line 99
    move-result p0

    .line 100
    invoke-static {p0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 101
    .line 102
    .line 103
    move-result p0

    .line 104
    invoke-static {p4, p0}, Lb04;->c(FF)J

    .line 105
    .line 106
    .line 107
    move-result-wide p2

    .line 108
    invoke-static {p2, p3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    new-instance p2, Li12;

    .line 113
    .line 114
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 115
    .line 116
    .line 117
    return-object p2
.end method

.method private static final native nativeDiscardBlockSlotFrames()V
.end method

.method private static final native nativeMeasureBlockSlot(Ljava/lang/String;FFF)F
.end method

.method private final resolveBreakStrategy(Ljava/lang/Integer;)I
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->breakStrategies:Ljava/util/concurrent/ConcurrentHashMap;

    .line 10
    .line 11
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    check-cast p1, Ljava/lang/String;

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p1, 0x0

    .line 23
    :goto_0
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->resolveBreakStrategy(Ljava/lang/String;)I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0
.end method

.method private final resolveEllipsize(Ljava/lang/Integer;)Landroid/text/TextUtils$TruncateAt;
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/EllipsizeUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/EllipsizeUtils;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->ellipsizeModeByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 10
    .line 11
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    check-cast p1, Ljava/lang/String;

    .line 20
    .line 21
    if-nez p1, :cond_1

    .line 22
    .line 23
    :cond_0
    const-string p1, "tail"

    .line 24
    .line 25
    :cond_1
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/common/EllipsizeUtils;->resolveTruncateAt(Ljava/lang/String;)Landroid/text/TextUtils$TruncateAt;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method private final resolveFontScalingSettings(Ljava/lang/Integer;Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;
    .locals 3

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->fontScalingSettings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    check-cast p1, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move-object p1, p0

    .line 22
    :goto_0
    if-eqz p2, :cond_2

    .line 23
    .line 24
    const-string v0, "allowFontScaling"

    .line 25
    .line 26
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_1

    .line 31
    .line 32
    move-object v1, p2

    .line 33
    goto :goto_1

    .line 34
    :cond_1
    move-object v1, p0

    .line 35
    :goto_1
    if-eqz v1, :cond_2

    .line 36
    .line 37
    invoke-interface {v1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    goto :goto_2

    .line 42
    :cond_2
    if-eqz p1, :cond_3

    .line 43
    .line 44
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->getAllowFontScaling()Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    goto :goto_2

    .line 49
    :cond_3
    const/4 v0, 0x1

    .line 50
    :goto_2
    if-eqz p2, :cond_5

    .line 51
    .line 52
    const-string v1, "maxFontSizeMultiplier"

    .line 53
    .line 54
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    if-nez v2, :cond_4

    .line 59
    .line 60
    move-object p2, p0

    .line 61
    :cond_4
    if-eqz p2, :cond_5

    .line 62
    .line 63
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 64
    .line 65
    .line 66
    move-result-wide p0

    .line 67
    double-to-float p0, p0

    .line 68
    goto :goto_3

    .line 69
    :cond_5
    if-eqz p1, :cond_6

    .line 70
    .line 71
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->getMaxFontSizeMultiplier()F

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    goto :goto_3

    .line 76
    :cond_6
    const/4 p0, 0x0

    .line 77
    :goto_3
    new-instance p1, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 78
    .line 79
    invoke-direct {p1, v0, p0}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;-><init>(ZF)V

    .line 80
    .line 81
    .line 82
    return-object p1
.end method

.method private final resolveMaxLines(Ljava/lang/Integer;)I
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    sget-object p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->numberOfLinesByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p1, p0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p0, Ljava/lang/Integer;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    return p0
.end method

.method public static synthetic store$default(Lcom/swmansion/enriched/markdown/MeasurementStore;ILjava/lang/CharSequence;Landroid/text/TextPaint;FILjava/lang/Object;)Z
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x8

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/MeasurementStore;->store(ILjava/lang/CharSequence;Landroid/text/TextPaint;F)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method private final truncatedHeight(Landroid/text/StaticLayout;ILjava/lang/CharSequence;)F
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-gtz p2, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    add-int/lit8 p2, p2, -0x1

    .line 6
    .line 7
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineBottom(I)I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    int-to-float v1, v1

    .line 12
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureLeakedTrailingMargin(Landroid/text/StaticLayout;ILjava/lang/CharSequence;)F

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    sub-float/2addr v1, p0

    .line 17
    cmpg-float p0, v1, v0

    .line 18
    .line 19
    if-gez p0, :cond_1

    .line 20
    .line 21
    return v0

    .line 22
    :cond_1
    return v1
.end method

.method private final tryRenderMarkdown(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZZFLjava/util/Map;Ljava/util/Map;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)Landroid/text/Spannable;
    .locals 11
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Landroid/content/Context;",
            "Lcom/swmansion/enriched/markdown/parser/Md4cFlags;",
            "ZZF",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            ">;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            ")",
            "Landroid/text/Spannable;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x0

    .line 2
    if-nez p2, :cond_0

    .line 3
    .line 4
    return-object p0

    .line 5
    :cond_0
    :try_start_0
    sget-object v0, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->getShared()Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/16 v9, 0x60

    .line 12
    .line 13
    const/4 v10, 0x0

    .line 14
    const/4 v7, 0x0

    .line 15
    const/4 v8, 0x0

    .line 16
    move-object v2, p1

    .line 17
    move-object v3, p4

    .line 18
    move/from16 v4, p5

    .line 19
    .line 20
    move-object/from16 v5, p10

    .line 21
    .line 22
    move-object/from16 v6, p11

    .line 23
    .line 24
    invoke-static/range {v1 .. v10}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseMarkdown$default(Lcom/swmansion/enriched/markdown/parser/Parser;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;ZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    if-nez p1, :cond_1

    .line 29
    .line 30
    return-object p0

    .line 31
    :cond_1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 32
    .line 33
    move/from16 v2, p6

    .line 34
    .line 35
    move/from16 v3, p7

    .line 36
    .line 37
    invoke-direct {v0, p2, p3, v2, v3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V

    .line 38
    .line 39
    .line 40
    move-object/from16 p2, p8

    .line 41
    .line 42
    invoke-virtual {v0, p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 43
    .line 44
    .line 45
    move-object/from16 p2, p9

    .line 46
    .line 47
    invoke-virtual {v0, p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 48
    .line 49
    .line 50
    sget-object p2, Lcom/swmansion/enriched/markdown/MeasurementStore;->measureRenderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 51
    .line 52
    const/4 v2, 0x4

    .line 53
    const/4 v3, 0x0

    .line 54
    const/4 v4, 0x0

    .line 55
    move-object p4, p2

    .line 56
    move-object/from16 p6, p3

    .line 57
    .line 58
    move-object/from16 p5, v0

    .line 59
    .line 60
    move/from16 p8, v2

    .line 61
    .line 62
    move-object/from16 p9, v3

    .line 63
    .line 64
    move-object/from16 p7, v4

    .line 65
    .line 66
    invoke-static/range {p4 .. p9}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;ILjava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    const/4 v0, 0x4

    .line 70
    const/4 v1, 0x0

    .line 71
    const/4 v2, 0x0

    .line 72
    const/4 v3, 0x0

    .line 73
    move-object p3, p2

    .line 74
    move-object p2, p1

    .line 75
    move-object p1, p3

    .line 76
    move/from16 p5, v0

    .line 77
    .line 78
    move-object/from16 p6, v1

    .line 79
    .line 80
    move-object p3, v2

    .line 81
    move-object p4, v3

    .line 82
    invoke-static/range {p1 .. p6}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderDocument$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)Landroid/text/SpannableStringBuilder;

    .line 83
    .line 84
    .line 85
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 86
    return-object p0

    .line 87
    :catch_0
    move-exception v0

    .line 88
    move-object p1, v0

    .line 89
    const-string p2, "MeasurementStore"

    .line 90
    .line 91
    const-string v0, "Failed to render markdown for measurement, falling back to raw text"

    .line 92
    .line 93
    invoke-static {p2, v0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 94
    .line 95
    .line 96
    return-object p0
.end method

.method public static synthetic tryRenderMarkdown$default(Lcom/swmansion/enriched/markdown/MeasurementStore;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZZFLjava/util/Map;Ljava/util/Map;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;ILjava/lang/Object;)Landroid/text/Spannable;
    .locals 1

    .line 1
    and-int/lit16 p13, p12, 0x80

    .line 2
    .line 3
    sget-object v0, Lwk0;->W:Lwk0;

    .line 4
    .line 5
    if-eqz p13, :cond_0

    .line 6
    .line 7
    move-object p8, v0

    .line 8
    :cond_0
    and-int/lit16 p13, p12, 0x100

    .line 9
    .line 10
    if-eqz p13, :cond_1

    .line 11
    .line 12
    move-object p9, v0

    .line 13
    :cond_1
    and-int/lit16 p13, p12, 0x200

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    if-eqz p13, :cond_2

    .line 17
    .line 18
    move-object p10, v0

    .line 19
    :cond_2
    and-int/lit16 p12, p12, 0x400

    .line 20
    .line 21
    if-eqz p12, :cond_3

    .line 22
    .line 23
    move-object p11, v0

    .line 24
    :cond_3
    invoke-direct/range {p0 .. p11}, Lcom/swmansion/enriched/markdown/MeasurementStore;->tryRenderMarkdown(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZZFLjava/util/Map;Ljava/util/Map;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)Landroid/text/Spannable;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method

.method private final visibleLineCount(Landroid/text/StaticLayout;Ljava/lang/Integer;)I
    .locals 0

    .line 1
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->resolveMaxLines(Ljava/lang/Integer;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-lez p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/text/StaticLayout;->getLineCount()I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    invoke-static {p0, p1}, Ljava/lang/Math;->min(II)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0

    .line 16
    :cond_0
    invoke-virtual {p1}, Landroid/text/StaticLayout;->getLineCount()I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0
.end method


# virtual methods
.method public final clearBreakStrategy(I)V
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->breakStrategies:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final clearFontScalingSettings(I)V
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->fontScalingSettings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final contentBoxWidthPx(I)Ljava/lang/Float;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 12
    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedWidth()F

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_0
    const/4 p0, 0x0

    .line 25
    return-object p0
.end method

.method public final getMeasureById(Landroid/content/Context;Ljava/lang/Integer;FLuc3;FLuc3;Lcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;)J
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/Integer;",
            "F",
            "Luc3;",
            "F",
            "Luc3;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Z",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)J"
        }
    .end annotation

    .line 1
    move-object v4, p7

    .line 2
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    invoke-virtual/range {p9 .. p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const-string v0, "markdown"

    .line 9
    .line 10
    const-string v1, ""

    .line 11
    .line 12
    invoke-static {p7, v0, v1}, Lcom/swmansion/enriched/markdown/utils/common/ReadableMapExtensionsKt;->getStringOrDefault(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    sget-object v7, Luc3;->X:Luc3;

    .line 21
    .line 22
    if-nez v0, :cond_1

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    if-ne p4, v7, :cond_0

    .line 26
    .line 27
    invoke-static {p3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    move v1, v0

    .line 33
    :goto_0
    invoke-static {v1, v0}, Lb04;->c(FF)J

    .line 34
    .line 35
    .line 36
    move-result-wide v0

    .line 37
    return-wide v0

    .line 38
    :cond_1
    if-eqz p2, :cond_4

    .line 39
    .line 40
    if-eqz v4, :cond_4

    .line 41
    .line 42
    const-string v0, "numberOfLines"

    .line 43
    .line 44
    invoke-interface {p7, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-eqz v1, :cond_2

    .line 49
    .line 50
    sget-object v1, Lcom/swmansion/enriched/markdown/MeasurementStore;->numberOfLinesByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 51
    .line 52
    invoke-interface {p7, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 53
    .line 54
    .line 55
    move-result-wide v5

    .line 56
    double-to-int v0, v5

    .line 57
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    invoke-interface {v1, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    :cond_2
    const-string v0, "ellipsizeMode"

    .line 65
    .line 66
    invoke-interface {p7, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 67
    .line 68
    .line 69
    move-result v1

    .line 70
    if-eqz v1, :cond_4

    .line 71
    .line 72
    sget-object v1, Lcom/swmansion/enriched/markdown/MeasurementStore;->ellipsizeModeByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 73
    .line 74
    invoke-interface {p7, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    if-nez v0, :cond_3

    .line 79
    .line 80
    const-string v0, "tail"

    .line 81
    .line 82
    :cond_3
    invoke-interface {v1, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    :cond_4
    move-object v0, p0

    .line 86
    move-object v1, p1

    .line 87
    move-object v2, p2

    .line 88
    move v3, p3

    .line 89
    move/from16 v5, p8

    .line 90
    .line 91
    move-object/from16 v6, p9

    .line 92
    .line 93
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/MeasurementStore;->getMeasureByIdInternal(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;)J

    .line 94
    .line 95
    .line 96
    move-result-wide v0

    .line 97
    if-ne p4, v7, :cond_5

    .line 98
    .line 99
    invoke-static {p3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 100
    .line 101
    .line 102
    move-result v2

    .line 103
    goto :goto_1

    .line 104
    :cond_5
    invoke-static {v0, v1}, Lb04;->b(J)F

    .line 105
    .line 106
    .line 107
    move-result v2

    .line 108
    :goto_1
    const-wide v3, 0xffffffffL

    .line 109
    .line 110
    .line 111
    .line 112
    .line 113
    and-long/2addr v0, v3

    .line 114
    long-to-int v0, v0

    .line 115
    invoke-static {v0}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    sget-object v1, Luc3;->Y:Luc3;

    .line 120
    .line 121
    if-ne p6, v1, :cond_6

    .line 122
    .line 123
    invoke-static {p5}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 124
    .line 125
    .line 126
    move-result v1

    .line 127
    cmpl-float v3, v0, v1

    .line 128
    .line 129
    if-lez v3, :cond_6

    .line 130
    .line 131
    move v0, v1

    .line 132
    :cond_6
    invoke-static {v2, v0}, Lb04;->c(FF)J

    .line 133
    .line 134
    .line 135
    move-result-wide v0

    .line 136
    return-wide v0
.end method

.method public final invalidate(I)V
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final release(I)V
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->numberOfLinesByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->ellipsizeModeByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 20
    .line 21
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->wrappedCodeBlocks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 29
    .line 30
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public final store(ILjava/lang/CharSequence;Landroid/text/TextPaint;F)Z
    .locals 14

    .line 1
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    check-cast v1, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedWidth()F

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getCachedSize()J

    .line 25
    .line 26
    .line 27
    move-result-wide v5

    .line 28
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;->getMarkdownHash()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    move v13, v1

    .line 33
    move v8, v4

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    const-wide/16 v5, 0x0

    .line 36
    .line 37
    move v13, v2

    .line 38
    move v8, v3

    .line 39
    :goto_0
    new-instance v12, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;

    .line 40
    .line 41
    invoke-virtual/range {p3 .. p3}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    if-nez v1, :cond_1

    .line 46
    .line 47
    sget-object v1, Landroid/graphics/Typeface;->DEFAULT:Landroid/graphics/Typeface;

    .line 48
    .line 49
    :cond_1
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    invoke-virtual/range {p3 .. p3}, Landroid/graphics/Paint;->getTextSize()F

    .line 53
    .line 54
    .line 55
    move-result v4

    .line 56
    invoke-direct {v12, v1, v4}, Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;-><init>(Landroid/graphics/Typeface;F)V

    .line 57
    .line 58
    .line 59
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    move-object/from16 v11, p2

    .line 64
    .line 65
    move-object/from16 v4, p3

    .line 66
    .line 67
    invoke-direct {p0, v8, v11, v4, v1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->measure(FLjava/lang/CharSequence;Landroid/text/TextPaint;Ljava/lang/Integer;)J

    .line 68
    .line 69
    .line 70
    move-result-wide v9

    .line 71
    cmpl-float p0, p4, v3

    .line 72
    .line 73
    if-lez p0, :cond_2

    .line 74
    .line 75
    invoke-static {v9, v10}, Lb04;->b(J)F

    .line 76
    .line 77
    .line 78
    move-result p0

    .line 79
    const-wide v3, 0xffffffffL

    .line 80
    .line 81
    .line 82
    .line 83
    .line 84
    and-long/2addr v9, v3

    .line 85
    long-to-int v1, v9

    .line 86
    invoke-static {v1}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    invoke-static/range {p4 .. p4}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 91
    .line 92
    .line 93
    move-result v3

    .line 94
    add-float/2addr v3, v1

    .line 95
    invoke-static {p0, v3}, Lb04;->c(FF)J

    .line 96
    .line 97
    .line 98
    move-result-wide v9

    .line 99
    :cond_2
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    new-instance v7, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;

    .line 104
    .line 105
    invoke-direct/range {v7 .. v13}, Lcom/swmansion/enriched/markdown/MeasurementStore$MeasurementParams;-><init>(FJLjava/lang/CharSequence;Lcom/swmansion/enriched/markdown/MeasurementStore$PaintParams;I)V

    .line 106
    .line 107
    .line 108
    invoke-interface {v0, p0, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    cmp-long p0, v5, v9

    .line 112
    .line 113
    if-eqz p0, :cond_3

    .line 114
    .line 115
    const/4 p0, 0x1

    .line 116
    return p0

    .line 117
    :cond_3
    return v2
.end method

.method public final updateBreakStrategy(ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->breakStrategies:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final updateEllipsizeMode(ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->ellipsizeModeByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final updateFontScalingSettings(IZF)V
    .locals 3

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->fontScalingSettings:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 12
    .line 13
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    new-instance v2, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;

    .line 18
    .line 19
    invoke-direct {v2, p2, p3}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;-><init>(ZF)V

    .line 20
    .line 21
    .line 22
    invoke-interface {p0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->getAllowFontScaling()Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-ne p0, p2, :cond_0

    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/MeasurementStore$FontScalingSettings;->getMaxFontSizeMultiplier()F

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    cmpg-float p0, p0, p3

    .line 38
    .line 39
    if-eqz p0, :cond_1

    .line 40
    .line 41
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 42
    .line 43
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    :cond_1
    return-void
.end method

.method public final updateNumberOfLines(II)V
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->numberOfLinesByViewId:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final updateWrappedCodeBlocks(ILjava/util/Set;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p2}, Ljava/util/Set;->isEmpty()Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->wrappedCodeBlocks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {v0, p0}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-interface {v0, p0, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    :goto_0
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 28
    .line 29
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    return-void
.end method
