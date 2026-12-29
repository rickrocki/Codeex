.class public final Lcom/facebook/react/views/image/ReactImageView;
.super Lo01;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/image/ReactImageView$Companion;,
        Lcom/facebook/react/views/image/ReactImageView$TilePostprocessor;,
        Lcom/facebook/react/views/image/ReactImageView$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/image/ReactImageView$Companion;

.field public static final REMOTE_IMAGE_FADE_DURATION_MS:I = 0x12c

.field private static final tileMatrix:Landroid/graphics/Matrix;


# instance fields
.field private cachedImageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

.field private callerContext:Ljava/lang/Object;

.field private controllerForTesting:Lw60;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lw60;"
        }
    .end annotation
.end field

.field private defaultImageDrawable:Landroid/graphics/drawable/Drawable;

.field private diskCacheProbeCandidates:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;"
        }
    .end annotation
.end field

.field private downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/views/image/ReactImageDownloadListener<",
            "Lmc1;",
            ">;"
        }
    .end annotation
.end field

.field private final draweeControllerBuilder:Lu;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lu;"
        }
    .end annotation
.end field

.field private fadeDurationMs:I

.field private final globalImageLoadListener:Lcom/facebook/react/views/image/GlobalImageLoadListener;

.field private headers:Lcom/facebook/react/bridge/ReadableMap;

.field private imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

.field private isDirty:Z

.field private iterativeBoxBlurPostProcessor:Lmg1;

.field private loadingImageDrawable:Landroid/graphics/drawable/Drawable;

.field private overlayColor:I

.field private progressiveRenderingEnabled:Z

.field private resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

.field private resizeMultiplier:F

.field private scaleType:Lbi2;

.field private final sources:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;"
        }
    .end annotation
.end field

.field private tileMode:Landroid/graphics/Shader$TileMode;

.field private tilePostprocessor:Lcom/facebook/react/views/image/ReactImageView$TilePostprocessor;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/image/ReactImageView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/image/ReactImageView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/image/ReactImageView;->Companion:Lcom/facebook/react/views/image/ReactImageView$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/graphics/Matrix;

    .line 10
    .line 11
    invoke-direct {v0}, Landroid/graphics/Matrix;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/facebook/react/views/image/ReactImageView;->tileMatrix:Landroid/graphics/Matrix;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lu;Lcom/facebook/react/views/image/GlobalImageLoadListener;Ljava/lang/Object;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lu;",
            "Lcom/facebook/react/views/image/GlobalImageLoadListener;",
            "Ljava/lang/Object;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/facebook/react/views/image/ReactImageView;->Companion:Lcom/facebook/react/views/image/ReactImageView$Companion;

    .line 8
    .line 9
    invoke-static {v0, p1}, Lcom/facebook/react/views/image/ReactImageView$Companion;->access$buildHierarchy(Lcom/facebook/react/views/image/ReactImageView$Companion;Landroid/content/Context;)Lm01;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-direct {p0, p1}, Lwh0;-><init>(Landroid/content/Context;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0, v0}, Lwh0;->setHierarchy(Luh0;)V

    .line 17
    .line 18
    .line 19
    iput-object p2, p0, Lcom/facebook/react/views/image/ReactImageView;->draweeControllerBuilder:Lu;

    .line 20
    .line 21
    iput-object p3, p0, Lcom/facebook/react/views/image/ReactImageView;->globalImageLoadListener:Lcom/facebook/react/views/image/GlobalImageLoadListener;

    .line 22
    .line 23
    iput-object p4, p0, Lcom/facebook/react/views/image/ReactImageView;->callerContext:Ljava/lang/Object;

    .line 24
    .line 25
    new-instance p1, Ljava/util/ArrayList;

    .line 26
    .line 27
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 31
    .line 32
    sget-object p1, Lvk0;->W:Lvk0;

    .line 33
    .line 34
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->diskCacheProbeCandidates:Ljava/util/List;

    .line 35
    .line 36
    invoke-static {}, Lcom/facebook/react/views/image/ImageResizeMode;->defaultValue()Lbi2;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->scaleType:Lbi2;

    .line 41
    .line 42
    invoke-static {}, Lcom/facebook/react/views/image/ImageResizeMode;->defaultTileMode()Landroid/graphics/Shader$TileMode;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->tileMode:Landroid/graphics/Shader$TileMode;

    .line 47
    .line 48
    const/4 p1, -0x1

    .line 49
    iput p1, p0, Lcom/facebook/react/views/image/ReactImageView;->fadeDurationMs:I

    .line 50
    .line 51
    const/high16 p1, 0x3f800000    # 1.0f

    .line 52
    .line 53
    iput p1, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMultiplier:F

    .line 54
    .line 55
    sget-object p1, Lcom/facebook/react/views/image/ImageResizeMethod;->AUTO:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 56
    .line 57
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 58
    .line 59
    const/4 p1, 0x1

    .line 60
    invoke-virtual {p0, p1}, Lwh0;->setLegacyVisibilityHandlingEnabled(Z)V

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method public static final synthetic access$getScaleType$p(Lcom/facebook/react/views/image/ReactImageView;)Lbi2;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/image/ReactImageView;->scaleType:Lbi2;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getTileMatrix$cp()Landroid/graphics/Matrix;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/views/image/ReactImageView;->tileMatrix:Landroid/graphics/Matrix;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getTileMode$p(Lcom/facebook/react/views/image/ReactImageView;)Landroid/graphics/Shader$TileMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/image/ReactImageView;->tileMode:Landroid/graphics/Shader$TileMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public static synthetic c(Lcom/facebook/react/views/image/ReactImageView;Landroid/graphics/Canvas;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/views/image/ReactImageView;->onDraw$lambda$0(Lcom/facebook/react/views/image/ReactImageView;Landroid/graphics/Canvas;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final computeCacheControl(Ljava/lang/String;)Lcom/facebook/react/modules/fresco/ImageCacheControl;
    .locals 0

    .line 1
    if-eqz p1, :cond_2

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    sparse-switch p0, :sswitch_data_0

    .line 8
    .line 9
    .line 10
    goto :goto_0

    .line 11
    :sswitch_0
    const-string p0, "default"

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_2

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :sswitch_1
    const-string p0, "only-if-cached"

    .line 21
    .line 22
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-eqz p0, :cond_0

    .line 27
    .line 28
    sget-object p0, Lcom/facebook/react/modules/fresco/ImageCacheControl;->ONLY_IF_CACHED:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 29
    .line 30
    return-object p0

    .line 31
    :sswitch_2
    const-string p0, "reload"

    .line 32
    .line 33
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    if-eqz p0, :cond_0

    .line 38
    .line 39
    sget-object p0, Lcom/facebook/react/modules/fresco/ImageCacheControl;->RELOAD:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 40
    .line 41
    return-object p0

    .line 42
    :sswitch_3
    const-string p0, "force-cache"

    .line 43
    .line 44
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    if-nez p0, :cond_1

    .line 49
    .line 50
    :cond_0
    :goto_0
    sget-object p0, Lcom/facebook/react/modules/fresco/ImageCacheControl;->DEFAULT:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 51
    .line 52
    return-object p0

    .line 53
    :cond_1
    sget-object p0, Lcom/facebook/react/modules/fresco/ImageCacheControl;->FORCE_CACHE:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 54
    .line 55
    return-object p0

    .line 56
    :cond_2
    sget-object p0, Lcom/facebook/react/modules/fresco/ImageCacheControl;->DEFAULT:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 57
    .line 58
    return-object p0

    .line 59
    :sswitch_data_0
    .sparse-switch
        -0x5d3acde0 -> :sswitch_3
        -0x37b57e67 -> :sswitch_2
        0x2a216ef1 -> :sswitch_1
        0x5c13d641 -> :sswitch_0
    .end sparse-switch
.end method

.method private final computeRequestLevel(Lcom/facebook/react/modules/fresco/ImageCacheControl;)Lkd1;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/views/image/ReactImageView$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    aget p0, p0, p1

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    if-ne p0, p1, :cond_0

    .line 11
    .line 12
    sget-object p0, Lkd1;->Y:Lkd1;

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    sget-object p0, Lkd1;->X:Lkd1;

    .line 16
    .line 17
    return-object p0
.end method

.method public static synthetic d(Lcom/facebook/react/views/image/ReactImageView;Ljava/util/ArrayList;Lld1;Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;Ltc1;Ljava/lang/Object;)Lp90;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateViewFromRequest$lambda$3(Lcom/facebook/react/views/image/ReactImageView;Ljava/util/ArrayList;Lld1;Lld1;Ltc1;Ljava/lang/Object;)Lp90;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final getResizeOptions()Lce2;
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    int-to-float v0, v0

    .line 6
    iget v1, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMultiplier:F

    .line 7
    .line 8
    mul-float/2addr v0, v1

    .line 9
    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    int-to-float v1, v1

    .line 18
    iget p0, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMultiplier:F

    .line 19
    .line 20
    mul-float/2addr v1, p0

    .line 21
    invoke-static {v1}, Ljava/lang/Math;->round(F)I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-lez v0, :cond_0

    .line 26
    .line 27
    if-lez p0, :cond_0

    .line 28
    .line 29
    new-instance v1, Lce2;

    .line 30
    .line 31
    invoke-direct {v1, v0, p0}, Lce2;-><init>(II)V

    .line 32
    .line 33
    .line 34
    return-object v1

    .line 35
    :cond_0
    const/4 p0, 0x0

    .line 36
    return-object p0
.end method

.method private final hasMultipleSources()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    const/4 v0, 0x1

    .line 8
    if-le p0, v0, :cond_0

    .line 9
    .line 10
    return v0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method private final isTiled()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/image/ReactImageView;->tileMode:Landroid/graphics/Shader$TileMode;

    .line 2
    .line 3
    sget-object v0, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 4
    .line 5
    if-eq p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method private final maybeUpdateViewFromRequest(Z)V
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    sget-object v0, Leg2;->b:Leg2;

    .line 4
    .line 5
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 6
    .line 7
    if-nez v2, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getCacheControl()Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-direct {v1, v2}, Lcom/facebook/react/views/image/ReactImageView;->computeRequestLevel(Lcom/facebook/react/modules/fresco/ImageCacheControl;)Lkd1;

    .line 19
    .line 20
    .line 21
    move-result-object v4

    .line 22
    new-instance v5, Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 25
    .line 26
    .line 27
    iget-object v6, v1, Lcom/facebook/react/views/image/ReactImageView;->iterativeBoxBlurPostProcessor:Lmg1;

    .line 28
    .line 29
    if-eqz v6, :cond_1

    .line 30
    .line 31
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    :cond_1
    iget-object v6, v1, Lcom/facebook/react/views/image/ReactImageView;->tilePostprocessor:Lcom/facebook/react/views/image/ReactImageView$TilePostprocessor;

    .line 35
    .line 36
    if-eqz v6, :cond_2

    .line 37
    .line 38
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    :cond_2
    sget-object v6, Lcom/facebook/react/views/image/MultiPostprocessor;->Companion:Lcom/facebook/react/views/image/MultiPostprocessor$Companion;

    .line 42
    .line 43
    invoke-virtual {v6, v5}, Lcom/facebook/react/views/image/MultiPostprocessor$Companion;->from(Ljava/util/List;)Lt32;

    .line 44
    .line 45
    .line 46
    move-result-object v5

    .line 47
    const/4 v7, 0x0

    .line 48
    if-eqz p1, :cond_3

    .line 49
    .line 50
    invoke-direct {v1}, Lcom/facebook/react/views/image/ReactImageView;->getResizeOptions()Lce2;

    .line 51
    .line 52
    .line 53
    move-result-object v6

    .line 54
    goto :goto_0

    .line 55
    :cond_3
    move-object v6, v7

    .line 56
    :goto_0
    sget-object v8, Lwc1;->q:Lwc1;

    .line 57
    .line 58
    const-string v9, "ImagePipelineFactory was not initialized!"

    .line 59
    .line 60
    invoke-static {v8, v9}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v8}, Lwc1;->c()Ltc1;

    .line 64
    .line 65
    .line 66
    move-result-object v8

    .line 67
    sget-object v9, Lcom/facebook/react/modules/fresco/ImageCacheControl;->RELOAD:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 68
    .line 69
    if-ne v2, v9, :cond_5

    .line 70
    .line 71
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    new-instance v9, Lb70;

    .line 75
    .line 76
    const/16 v10, 0xf

    .line 77
    .line 78
    invoke-direct {v9, v3, v10}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 79
    .line 80
    .line 81
    iget-object v10, v8, Ltc1;->e:Ljq1;

    .line 82
    .line 83
    invoke-interface {v10, v9}, Ljq1;->n(Ly32;)I

    .line 84
    .line 85
    .line 86
    iget-object v10, v8, Ltc1;->f:Ltl0;

    .line 87
    .line 88
    invoke-virtual {v10, v9}, Ltl0;->n(Ly32;)I

    .line 89
    .line 90
    .line 91
    invoke-static {v3}, Lld1;->fromUri(Landroid/net/Uri;)Lld1;

    .line 92
    .line 93
    .line 94
    move-result-object v9

    .line 95
    if-eqz v9, :cond_4

    .line 96
    .line 97
    iget-object v10, v8, Ltc1;->g:Ljb0;

    .line 98
    .line 99
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v9}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 103
    .line 104
    .line 105
    move-result-object v10

    .line 106
    invoke-static {v9, v10}, Ljb0;->j(Lld1;Landroid/net/Uri;)Ltm2;

    .line 107
    .line 108
    .line 109
    move-result-object v9

    .line 110
    iget-object v10, v8, Ltc1;->b:Lrf0;

    .line 111
    .line 112
    invoke-virtual {v10}, Lrf0;->get()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v10

    .line 116
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    check-cast v10, Lqf0;

    .line 120
    .line 121
    invoke-virtual {v10}, Lqf0;->b()Lrl;

    .line 122
    .line 123
    .line 124
    move-result-object v11

    .line 125
    invoke-virtual {v11, v9}, Lrl;->d(Ltm2;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {v10}, Lqf0;->c()Lrl;

    .line 129
    .line 130
    .line 131
    move-result-object v11

    .line 132
    invoke-virtual {v11, v9}, Lrl;->d(Ltm2;)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v10}, Lqf0;->a()Lbe1;

    .line 136
    .line 137
    .line 138
    move-result-object v10

    .line 139
    invoke-virtual {v10}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 140
    .line 141
    .line 142
    move-result-object v10

    .line 143
    invoke-interface {v10}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 144
    .line 145
    .line 146
    move-result-object v10

    .line 147
    :goto_1
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 148
    .line 149
    .line 150
    move-result v11

    .line 151
    if-eqz v11, :cond_5

    .line 152
    .line 153
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v11

    .line 157
    check-cast v11, Ljava/util/Map$Entry;

    .line 158
    .line 159
    invoke-interface {v11}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    move-result-object v11

    .line 163
    check-cast v11, Lrl;

    .line 164
    .line 165
    invoke-virtual {v11, v9}, Lrl;->d(Ltm2;)V

    .line 166
    .line 167
    .line 168
    goto :goto_1

    .line 169
    :cond_4
    const-string v0, "Required value was null."

    .line 170
    .line 171
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 172
    .line 173
    .line 174
    return-void

    .line 175
    :cond_5
    invoke-static {v3}, Lmd1;->d(Landroid/net/Uri;)Lmd1;

    .line 176
    .line 177
    .line 178
    move-result-object v9

    .line 179
    iput-object v5, v9, Lmd1;->m:Lt32;

    .line 180
    .line 181
    iput-object v6, v9, Lmd1;->d:Lce2;

    .line 182
    .line 183
    iput-object v0, v9, Lmd1;->e:Leg2;

    .line 184
    .line 185
    iget-boolean v10, v1, Lcom/facebook/react/views/image/ReactImageView;->progressiveRenderingEnabled:Z

    .line 186
    .line 187
    iput-boolean v10, v9, Lmd1;->h:Z

    .line 188
    .line 189
    iput-object v4, v9, Lmd1;->b:Lkd1;

    .line 190
    .line 191
    iget-object v4, v1, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 192
    .line 193
    sget-object v10, Lcom/facebook/react/views/image/ImageResizeMethod;->NONE:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 194
    .line 195
    if-ne v4, v10, :cond_6

    .line 196
    .line 197
    sget-object v4, Lhh0;->Y:Lhh0;

    .line 198
    .line 199
    iput-object v4, v9, Lmd1;->r:Lhh0;

    .line 200
    .line 201
    :cond_6
    sget-object v4, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->Companion:Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;

    .line 202
    .line 203
    iget-object v11, v1, Lcom/facebook/react/views/image/ReactImageView;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 204
    .line 205
    invoke-virtual {v4, v9, v11, v2}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;->fromBuilderWithHeaders(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;)Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;

    .line 206
    .line 207
    .line 208
    move-result-object v4

    .line 209
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->globalImageLoadListener:Lcom/facebook/react/views/image/GlobalImageLoadListener;

    .line 210
    .line 211
    if-eqz v2, :cond_7

    .line 212
    .line 213
    invoke-interface {v2, v3}, Lcom/facebook/react/views/image/GlobalImageLoadListener;->onLoadAttempt(Landroid/net/Uri;)V

    .line 214
    .line 215
    .line 216
    :cond_7
    iget-object v9, v1, Lcom/facebook/react/views/image/ReactImageView;->draweeControllerBuilder:Lu;

    .line 217
    .line 218
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 219
    .line 220
    .line 221
    invoke-virtual {v9}, Lu;->a()V

    .line 222
    .line 223
    .line 224
    iput-object v7, v9, Lu;->d:Lea2;

    .line 225
    .line 226
    const/4 v11, 0x1

    .line 227
    iput-boolean v11, v9, Lu;->f:Z

    .line 228
    .line 229
    invoke-virtual {v1}, Lwh0;->getController()Lrh0;

    .line 230
    .line 231
    .line 232
    move-result-object v2

    .line 233
    iput-object v2, v9, Lu;->g:Lrh0;

    .line 234
    .line 235
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->cachedImageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 236
    .line 237
    if-eqz v2, :cond_9

    .line 238
    .line 239
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 240
    .line 241
    .line 242
    move-result-object v2

    .line 243
    invoke-static {v2}, Lmd1;->d(Landroid/net/Uri;)Lmd1;

    .line 244
    .line 245
    .line 246
    move-result-object v2

    .line 247
    iput-object v5, v2, Lmd1;->m:Lt32;

    .line 248
    .line 249
    iput-object v6, v2, Lmd1;->d:Lce2;

    .line 250
    .line 251
    iput-object v0, v2, Lmd1;->e:Leg2;

    .line 252
    .line 253
    iget-boolean v3, v1, Lcom/facebook/react/views/image/ReactImageView;->progressiveRenderingEnabled:Z

    .line 254
    .line 255
    iput-boolean v3, v2, Lmd1;->h:Z

    .line 256
    .line 257
    iget-object v3, v1, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 258
    .line 259
    if-ne v3, v10, :cond_8

    .line 260
    .line 261
    sget-object v3, Lhh0;->Y:Lhh0;

    .line 262
    .line 263
    iput-object v3, v2, Lmd1;->r:Lhh0;

    .line 264
    .line 265
    :cond_8
    invoke-virtual {v2}, Lmd1;->a()Lld1;

    .line 266
    .line 267
    .line 268
    move-result-object v2

    .line 269
    move-object v3, v2

    .line 270
    goto :goto_2

    .line 271
    :cond_9
    move-object v3, v7

    .line 272
    :goto_2
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->diskCacheProbeCandidates:Ljava/util/List;

    .line 273
    .line 274
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 275
    .line 276
    .line 277
    move-result v2

    .line 278
    if-eqz v2, :cond_a

    .line 279
    .line 280
    iput-object v4, v9, Lu;->b:Lld1;

    .line 281
    .line 282
    iput-object v3, v9, Lu;->c:Lld1;

    .line 283
    .line 284
    goto :goto_4

    .line 285
    :cond_a
    new-instance v2, Ljava/util/ArrayList;

    .line 286
    .line 287
    iget-object v10, v1, Lcom/facebook/react/views/image/ReactImageView;->diskCacheProbeCandidates:Ljava/util/List;

    .line 288
    .line 289
    invoke-interface {v10}, Ljava/util/List;->size()I

    .line 290
    .line 291
    .line 292
    move-result v10

    .line 293
    invoke-direct {v2, v10}, Ljava/util/ArrayList;-><init>(I)V

    .line 294
    .line 295
    .line 296
    iget-object v10, v1, Lcom/facebook/react/views/image/ReactImageView;->diskCacheProbeCandidates:Ljava/util/List;

    .line 297
    .line 298
    invoke-interface {v10}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 299
    .line 300
    .line 301
    move-result-object v10

    .line 302
    :goto_3
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 303
    .line 304
    .line 305
    move-result v12

    .line 306
    if-eqz v12, :cond_c

    .line 307
    .line 308
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 309
    .line 310
    .line 311
    move-result-object v12

    .line 312
    check-cast v12, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 313
    .line 314
    invoke-virtual {v12}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 315
    .line 316
    .line 317
    move-result-object v13

    .line 318
    invoke-static {v13}, Lmd1;->d(Landroid/net/Uri;)Lmd1;

    .line 319
    .line 320
    .line 321
    move-result-object v13

    .line 322
    iput-object v5, v13, Lmd1;->m:Lt32;

    .line 323
    .line 324
    iput-object v6, v13, Lmd1;->d:Lce2;

    .line 325
    .line 326
    iput-object v0, v13, Lmd1;->e:Leg2;

    .line 327
    .line 328
    iget-boolean v14, v1, Lcom/facebook/react/views/image/ReactImageView;->progressiveRenderingEnabled:Z

    .line 329
    .line 330
    iput-boolean v14, v13, Lmd1;->h:Z

    .line 331
    .line 332
    sget-object v14, Lkd1;->Y:Lkd1;

    .line 333
    .line 334
    iput-object v14, v13, Lmd1;->b:Lkd1;

    .line 335
    .line 336
    iget-object v14, v1, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 337
    .line 338
    sget-object v15, Lcom/facebook/react/views/image/ImageResizeMethod;->NONE:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 339
    .line 340
    if-ne v14, v15, :cond_b

    .line 341
    .line 342
    sget-object v14, Lhh0;->Y:Lhh0;

    .line 343
    .line 344
    iput-object v14, v13, Lmd1;->r:Lhh0;

    .line 345
    .line 346
    :cond_b
    sget-object v14, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->Companion:Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;

    .line 347
    .line 348
    iget-object v15, v1, Lcom/facebook/react/views/image/ReactImageView;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 349
    .line 350
    invoke-virtual {v12}, Lcom/facebook/react/views/imagehelper/ImageSource;->getCacheControl()Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 351
    .line 352
    .line 353
    move-result-object v12

    .line 354
    invoke-virtual {v14, v13, v15, v12}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;->fromBuilderWithHeaders(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;)Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;

    .line 355
    .line 356
    .line 357
    move-result-object v12

    .line 358
    invoke-virtual {v2, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 359
    .line 360
    .line 361
    goto :goto_3

    .line 362
    :cond_c
    iget-object v6, v1, Lcom/facebook/react/views/image/ReactImageView;->callerContext:Ljava/lang/Object;

    .line 363
    .line 364
    new-instance v0, Lea2;

    .line 365
    .line 366
    move-object v5, v8

    .line 367
    invoke-direct/range {v0 .. v6}, Lea2;-><init>(Lcom/facebook/react/views/image/ReactImageView;Ljava/util/ArrayList;Lld1;Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;Ltc1;Ljava/lang/Object;)V

    .line 368
    .line 369
    .line 370
    iput-object v0, v9, Lu;->d:Lea2;

    .line 371
    .line 372
    :goto_4
    iget-object v0, v1, Lcom/facebook/react/views/image/ReactImageView;->callerContext:Ljava/lang/Object;

    .line 373
    .line 374
    if-eqz v0, :cond_d

    .line 375
    .line 376
    iput-object v0, v9, Lu;->a:Ljava/lang/Object;

    .line 377
    .line 378
    :cond_d
    iget-object v0, v1, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 379
    .line 380
    if-eqz v0, :cond_e

    .line 381
    .line 382
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->controllerForTesting:Lw60;

    .line 383
    .line 384
    if-eqz v2, :cond_e

    .line 385
    .line 386
    new-instance v0, Lkv0;

    .line 387
    .line 388
    invoke-direct {v0}, Lkv0;-><init>()V

    .line 389
    .line 390
    .line 391
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 392
    .line 393
    invoke-virtual {v0, v2}, Lkv0;->a(Lw60;)V

    .line 394
    .line 395
    .line 396
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->controllerForTesting:Lw60;

    .line 397
    .line 398
    invoke-virtual {v0, v2}, Lkv0;->a(Lw60;)V

    .line 399
    .line 400
    .line 401
    iput-object v0, v9, Lu;->e:Lw60;

    .line 402
    .line 403
    goto :goto_5

    .line 404
    :cond_e
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->controllerForTesting:Lw60;

    .line 405
    .line 406
    if-eqz v2, :cond_f

    .line 407
    .line 408
    iput-object v2, v9, Lu;->e:Lw60;

    .line 409
    .line 410
    goto :goto_5

    .line 411
    :cond_f
    if-eqz v0, :cond_10

    .line 412
    .line 413
    iput-object v0, v9, Lu;->e:Lw60;

    .line 414
    .line 415
    :cond_10
    :goto_5
    iget-object v0, v1, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 416
    .line 417
    if-eqz v0, :cond_12

    .line 418
    .line 419
    invoke-virtual {v1}, Lwh0;->getHierarchy()Luh0;

    .line 420
    .line 421
    .line 422
    move-result-object v0

    .line 423
    check-cast v0, Lm01;

    .line 424
    .line 425
    iget-object v2, v1, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 426
    .line 427
    const/4 v3, 0x3

    .line 428
    if-nez v2, :cond_11

    .line 429
    .line 430
    iget-object v0, v0, Lm01;->e:Lkq0;

    .line 431
    .line 432
    invoke-virtual {v0, v7, v3}, Lkq0;->d(Landroid/graphics/drawable/Drawable;I)Landroid/graphics/drawable/Drawable;

    .line 433
    .line 434
    .line 435
    goto :goto_6

    .line 436
    :cond_11
    iget-object v4, v0, Lm01;->c:Lrg2;

    .line 437
    .line 438
    iget-object v5, v0, Lm01;->b:Landroid/content/res/Resources;

    .line 439
    .line 440
    invoke-static {v2, v4, v5}, Lfc3;->c(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 441
    .line 442
    .line 443
    move-result-object v2

    .line 444
    invoke-virtual {v0, v3}, Lm01;->e(I)Lmh0;

    .line 445
    .line 446
    .line 447
    move-result-object v0

    .line 448
    invoke-interface {v0, v2}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 449
    .line 450
    .line 451
    :cond_12
    :goto_6
    iget-object v0, v9, Lu;->d:Lea2;

    .line 452
    .line 453
    const/4 v2, 0x0

    .line 454
    if-eqz v0, :cond_14

    .line 455
    .line 456
    iget-object v0, v9, Lu;->b:Lld1;

    .line 457
    .line 458
    if-nez v0, :cond_13

    .line 459
    .line 460
    iget-object v0, v9, Lu;->c:Lld1;

    .line 461
    .line 462
    if-eqz v0, :cond_14

    .line 463
    .line 464
    :cond_13
    move v11, v2

    .line 465
    :cond_14
    const-string v0, "Cannot specify DataSourceSupplier with other ImageRequests! Use one or the other."

    .line 466
    .line 467
    if-eqz v11, :cond_1c

    .line 468
    .line 469
    iget-object v0, v9, Lu;->b:Lld1;

    .line 470
    .line 471
    if-nez v0, :cond_15

    .line 472
    .line 473
    iget-object v0, v9, Lu;->c:Lld1;

    .line 474
    .line 475
    if-eqz v0, :cond_15

    .line 476
    .line 477
    iput-object v0, v9, Lu;->b:Lld1;

    .line 478
    .line 479
    iput-object v7, v9, Lu;->c:Lld1;

    .line 480
    .line 481
    :cond_15
    invoke-static {}, Lqy0;->c()V

    .line 482
    .line 483
    .line 484
    move-object v0, v9

    .line 485
    check-cast v0, Lr22;

    .line 486
    .line 487
    invoke-static {}, Lqy0;->c()V

    .line 488
    .line 489
    .line 490
    :try_start_0
    iget-object v3, v0, Lu;->g:Lrh0;

    .line 491
    .line 492
    sget-object v4, Lu;->j:Ljava/util/concurrent/atomic/AtomicLong;

    .line 493
    .line 494
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicLong;->getAndIncrement()J

    .line 495
    .line 496
    .line 497
    move-result-wide v4

    .line 498
    invoke-static {v4, v5}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 499
    .line 500
    .line 501
    move-result-object v4

    .line 502
    instance-of v5, v3, Lq22;

    .line 503
    .line 504
    if-eqz v5, :cond_16

    .line 505
    .line 506
    check-cast v3, Lq22;

    .line 507
    .line 508
    goto :goto_7

    .line 509
    :cond_16
    iget-object v3, v0, Lr22;->l:Ljy2;

    .line 510
    .line 511
    iget-object v5, v3, Ljy2;->W:Ljava/lang/Object;

    .line 512
    .line 513
    move-object v11, v5

    .line 514
    check-cast v11, Landroid/content/res/Resources;

    .line 515
    .line 516
    iget-object v5, v3, Ljy2;->X:Ljava/lang/Object;

    .line 517
    .line 518
    move-object v12, v5

    .line 519
    check-cast v12, Lcd0;

    .line 520
    .line 521
    iget-object v5, v3, Ljy2;->Y:Ljava/lang/Object;

    .line 522
    .line 523
    move-object v13, v5

    .line 524
    check-cast v13, Liw1;

    .line 525
    .line 526
    iget-object v5, v3, Ljy2;->Z:Ljava/lang/Object;

    .line 527
    .line 528
    move-object v14, v5

    .line 529
    check-cast v14, Ljb0;

    .line 530
    .line 531
    iget-object v5, v3, Ljy2;->a0:Ljava/lang/Object;

    .line 532
    .line 533
    move-object v15, v5

    .line 534
    check-cast v15, Lg13;

    .line 535
    .line 536
    iget-object v5, v3, Ljy2;->b0:Ljava/lang/Object;

    .line 537
    .line 538
    move-object/from16 v16, v5

    .line 539
    .line 540
    check-cast v16, Ljq1;

    .line 541
    .line 542
    new-instance v10, Lq22;

    .line 543
    .line 544
    invoke-direct/range {v10 .. v16}, Lq22;-><init>(Landroid/content/res/Resources;Lcd0;Liw1;Ljb0;Lg13;Ljq1;)V

    .line 545
    .line 546
    .line 547
    iget-object v3, v3, Ljy2;->c0:Ljava/lang/Object;

    .line 548
    .line 549
    check-cast v3, Lhb0;

    .line 550
    .line 551
    if-eqz v3, :cond_17

    .line 552
    .line 553
    iget-object v3, v3, Lhb0;->b:Ljava/lang/Object;

    .line 554
    .line 555
    check-cast v3, Ljava/lang/Boolean;

    .line 556
    .line 557
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 558
    .line 559
    .line 560
    move-result v3

    .line 561
    iput-boolean v3, v10, Lq22;->x:Z

    .line 562
    .line 563
    :cond_17
    move-object v3, v10

    .line 564
    :goto_7
    invoke-virtual {v0, v3, v4}, Lu;->b(Lrh0;Ljava/lang/String;)Ljr2;

    .line 565
    .line 566
    .line 567
    move-result-object v5

    .line 568
    iget-object v6, v0, Lu;->b:Lld1;

    .line 569
    .line 570
    iget-object v8, v0, Lr22;->k:Ltc1;

    .line 571
    .line 572
    iget-object v8, v8, Ltc1;->g:Ljb0;

    .line 573
    .line 574
    if-eqz v8, :cond_19

    .line 575
    .line 576
    if-eqz v6, :cond_19

    .line 577
    .line 578
    invoke-virtual {v6}, Lld1;->getPostprocessor()Lt32;

    .line 579
    .line 580
    .line 581
    move-result-object v8

    .line 582
    if-eqz v8, :cond_18

    .line 583
    .line 584
    invoke-static {v6}, Ljb0;->m(Lld1;)Lbj;

    .line 585
    .line 586
    .line 587
    move-result-object v6

    .line 588
    goto :goto_8

    .line 589
    :cond_18
    invoke-static {v6}, Ljb0;->h(Lld1;)Lbj;

    .line 590
    .line 591
    .line 592
    move-result-object v6

    .line 593
    goto :goto_8

    .line 594
    :cond_19
    move-object v6, v7

    .line 595
    :goto_8
    iget-object v8, v0, Lu;->a:Ljava/lang/Object;

    .line 596
    .line 597
    invoke-static {}, Lqy0;->c()V

    .line 598
    .line 599
    .line 600
    invoke-virtual {v3, v8, v4}, Lr;->f(Ljava/lang/Object;Ljava/lang/String;)V

    .line 601
    .line 602
    .line 603
    iput-boolean v2, v3, Lr;->o:Z

    .line 604
    .line 605
    iput-object v5, v3, Lq22;->w:Ljr2;

    .line 606
    .line 607
    invoke-virtual {v3, v7}, Lq22;->q(Lu10;)V

    .line 608
    .line 609
    .line 610
    iput-object v6, v3, Lq22;->v:Lbj;

    .line 611
    .line 612
    invoke-virtual {v3, v7}, Lq22;->q(Lu10;)V

    .line 613
    .line 614
    .line 615
    invoke-static {}, Lqy0;->c()V

    .line 616
    .line 617
    .line 618
    monitor-enter v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 619
    :try_start_1
    iget-object v2, v0, Lu;->b:Lld1;

    .line 620
    .line 621
    iput-object v2, v3, Lq22;->y:Lld1;

    .line 622
    .line 623
    iget-object v0, v0, Lu;->c:Lld1;

    .line 624
    .line 625
    iput-object v0, v3, Lq22;->z:Lld1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 626
    .line 627
    :try_start_2
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 628
    invoke-static {}, Lqy0;->c()V

    .line 629
    .line 630
    .line 631
    iget-object v0, v9, Lu;->e:Lw60;

    .line 632
    .line 633
    if-eqz v0, :cond_1a

    .line 634
    .line 635
    invoke-virtual {v3, v0}, Lr;->a(Lw60;)V

    .line 636
    .line 637
    .line 638
    :cond_1a
    iget-boolean v0, v9, Lu;->f:Z

    .line 639
    .line 640
    if-eqz v0, :cond_1b

    .line 641
    .line 642
    sget-object v0, Lu;->h:Ls;

    .line 643
    .line 644
    invoke-virtual {v3, v0}, Lr;->a(Lw60;)V

    .line 645
    .line 646
    .line 647
    :cond_1b
    invoke-static {}, Lqy0;->c()V

    .line 648
    .line 649
    .line 650
    invoke-virtual {v1, v3}, Lwh0;->setController(Lrh0;)V

    .line 651
    .line 652
    .line 653
    iput-object v7, v9, Lu;->d:Lea2;

    .line 654
    .line 655
    invoke-virtual {v9}, Lu;->a()V

    .line 656
    .line 657
    .line 658
    return-void

    .line 659
    :goto_9
    :try_start_3
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 660
    :try_start_4
    throw v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 661
    :catchall_0
    move-exception v0

    .line 662
    goto :goto_9

    .line 663
    :catchall_1
    move-exception v0

    .line 664
    invoke-static {}, Lqy0;->c()V

    .line 665
    .line 666
    .line 667
    throw v0

    .line 668
    :cond_1c
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 669
    .line 670
    .line 671
    return-void
.end method

.method private static final maybeUpdateViewFromRequest$lambda$3(Lcom/facebook/react/views/image/ReactImageView;Ljava/util/ArrayList;Lld1;Lld1;Ltc1;Ljava/lang/Object;)Lp90;
    .locals 14

    .line 1
    sget-object v5, Lkd1;->X:Lkd1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lwh0;->getController()Lrh0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Lq22;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    check-cast p0, Lq22;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object p0, v2

    .line 16
    :goto_0
    if-eqz p0, :cond_1

    .line 17
    .line 18
    monitor-enter p0

    .line 19
    monitor-exit p0

    .line 20
    iget-object p0, p0, Lr;->h:Ljava/lang/String;

    .line 21
    .line 22
    move-object v3, p0

    .line 23
    goto :goto_1

    .line 24
    :cond_1
    move-object v3, v2

    .line 25
    :goto_1
    new-instance p0, Ljava/util/ArrayList;

    .line 26
    .line 27
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    invoke-direct {p0, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 35
    .line 36
    .line 37
    move-result-object v6

    .line 38
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    :goto_2
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_2

    .line 46
    .line 47
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    move-object v4, v0

    .line 55
    check-cast v4, Lld1;

    .line 56
    .line 57
    move-object/from16 v0, p4

    .line 58
    .line 59
    move-object/from16 v1, p5

    .line 60
    .line 61
    invoke-static/range {v0 .. v5}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateViewFromRequest$lambda$3$dataSourceSupplierFor(Ltc1;Ljava/lang/Object;Lsd2;Ljava/lang/String;Lld1;Lkd1;)Ljr2;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    goto :goto_2

    .line 69
    :cond_2
    new-instance v0, Lqs0;

    .line 70
    .line 71
    invoke-direct {v0, p0}, Lqs0;-><init>(Ljava/util/ArrayList;)V

    .line 72
    .line 73
    .line 74
    const/4 p0, 0x1

    .line 75
    const/4 v12, 0x0

    .line 76
    const/4 v13, 0x2

    .line 77
    if-eqz p2, :cond_3

    .line 78
    .line 79
    sget-object v11, Lkd1;->Z:Lkd1;

    .line 80
    .line 81
    move-object/from16 v10, p2

    .line 82
    .line 83
    move-object/from16 v6, p4

    .line 84
    .line 85
    move-object/from16 v7, p5

    .line 86
    .line 87
    move-object v8, v2

    .line 88
    move-object v9, v3

    .line 89
    invoke-static/range {v6 .. v11}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateViewFromRequest$lambda$3$dataSourceSupplierFor(Ltc1;Ljava/lang/Object;Lsd2;Ljava/lang/String;Lld1;Lkd1;)Ljr2;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    new-array v4, v13, [Ljr2;

    .line 94
    .line 95
    aput-object v0, v4, v12

    .line 96
    .line 97
    aput-object v1, v4, p0

    .line 98
    .line 99
    invoke-static {v4}, Lq20;->a([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 107
    .line 108
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 109
    .line 110
    .line 111
    move-result v1

    .line 112
    new-instance v4, Lne1;

    .line 113
    .line 114
    invoke-direct {v4, v0, v1}, Lne1;-><init>(Ljava/util/ArrayList;Z)V

    .line 115
    .line 116
    .line 117
    move-object v6, v4

    .line 118
    move-object/from16 v0, p4

    .line 119
    .line 120
    move-object/from16 v1, p5

    .line 121
    .line 122
    move-object/from16 v4, p3

    .line 123
    .line 124
    goto :goto_3

    .line 125
    :cond_3
    move-object v6, v0

    .line 126
    move-object/from16 v4, p3

    .line 127
    .line 128
    move-object/from16 v1, p5

    .line 129
    .line 130
    move-object/from16 v0, p4

    .line 131
    .line 132
    :goto_3
    invoke-static/range {v0 .. v5}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateViewFromRequest$lambda$3$dataSourceSupplierFor(Ltc1;Ljava/lang/Object;Lsd2;Ljava/lang/String;Lld1;Lkd1;)Ljr2;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    new-array v0, v13, [Ljr2;

    .line 137
    .line 138
    aput-object v1, v0, v12

    .line 139
    .line 140
    aput-object v6, v0, p0

    .line 141
    .line 142
    invoke-static {v0}, Lq20;->a([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 147
    .line 148
    .line 149
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 150
    .line 151
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    new-instance v1, Lne1;

    .line 156
    .line 157
    invoke-direct {v1, p0, v0}, Lne1;-><init>(Ljava/util/ArrayList;Z)V

    .line 158
    .line 159
    .line 160
    new-instance p0, Lme1;

    .line 161
    .line 162
    invoke-direct {p0, v1}, Lme1;-><init>(Lne1;)V

    .line 163
    .line 164
    .line 165
    return-object p0
.end method

.method private static final maybeUpdateViewFromRequest$lambda$3$dataSourceSupplierFor(Ltc1;Ljava/lang/Object;Lsd2;Ljava/lang/String;Lld1;Lkd1;)Ljr2;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ltc1;",
            "Ljava/lang/Object;",
            "Lsd2;",
            "Ljava/lang/String;",
            "Lld1;",
            "Lkd1;",
            ")",
            "Ljr2;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Lsc1;

    .line 8
    .line 9
    move-object v1, p0

    .line 10
    move-object v2, p1

    .line 11
    move-object v3, p2

    .line 12
    move-object v4, p3

    .line 13
    move-object v5, p4

    .line 14
    move-object v6, p5

    .line 15
    invoke-direct/range {v0 .. v6}, Lsc1;-><init>(Ltc1;Ljava/lang/Object;Lsd2;Ljava/lang/String;Lld1;Lkd1;)V

    .line 16
    .line 17
    .line 18
    return-object v0
.end method

.method private static final onDraw$lambda$0(Lcom/facebook/react/views/image/ReactImageView;Landroid/graphics/Canvas;)Ln13;
    .locals 3

    .line 1
    :try_start_0
    invoke-super {p0, p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 2
    .line 3
    .line 4
    goto :goto_0

    .line 5
    :catch_0
    move-exception p1

    .line 6
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    check-cast v0, Lcom/facebook/react/bridge/ReactContext;

    .line 18
    .line 19
    invoke-static {v0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcher(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    sget-object v1, Lcom/facebook/react/views/image/ImageLoadEvent;->Companion:Lcom/facebook/react/views/image/ImageLoadEvent$Companion;

    .line 26
    .line 27
    invoke-static {p0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/view/View;)I

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    invoke-virtual {v1, v2, p0, p1}, Lcom/facebook/react/views/image/ImageLoadEvent$Companion;->createErrorEvent(IILjava/lang/Throwable;)Lcom/facebook/react/views/image/ImageLoadEvent;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-interface {v0, p0}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 40
    .line 41
    .line 42
    :cond_0
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 43
    .line 44
    return-object p0
.end method

.method private final setSourceImage()V
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 3
    .line 4
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->cachedImageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 5
    .line 6
    sget-object v0, Lvk0;->W:Lvk0;

    .line 7
    .line 8
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->diskCacheProbeCandidates:Ljava/util/List;

    .line 9
    .line 10
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 11
    .line 12
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 19
    .line 20
    sget-object v1, Lcom/facebook/react/views/imagehelper/ImageSource;->Companion:Lcom/facebook/react/views/imagehelper/ImageSource$Companion;

    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1, v2}, Lcom/facebook/react/views/imagehelper/ImageSource$Companion;->getTransparentBitmapImageSource(Landroid/content/Context;)Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->hasMultipleSources()Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_1

    .line 42
    .line 43
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableAsyncDiskCacheCheckInMultiSourceImageAndroid()Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    iget-object v3, p0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 56
    .line 57
    xor-int/lit8 v6, v0, 0x1

    .line 58
    .line 59
    const-wide/high16 v4, 0x3ff0000000000000L    # 1.0

    .line 60
    .line 61
    invoke-static/range {v1 .. v6}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->getBestSourceForSize(IILjava/util/List;DZ)Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    iget-object v1, v0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;->bestResult:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 66
    .line 67
    iput-object v1, p0, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 68
    .line 69
    iget-object v1, v0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;->bestResultInCache:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 70
    .line 71
    iput-object v1, p0, Lcom/facebook/react/views/image/ReactImageView;->cachedImageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 72
    .line 73
    iget-object v0, v0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;->diskCacheProbeCandidates:Ljava/util/List;

    .line 74
    .line 75
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->diskCacheProbeCandidates:Ljava/util/List;

    .line 76
    .line 77
    return-void

    .line 78
    :cond_1
    :goto_0
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 79
    .line 80
    const/4 v1, 0x0

    .line 81
    invoke-interface {v0, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    check-cast v0, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 86
    .line 87
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 88
    .line 89
    return-void
.end method

.method private final shouldResize(Lcom/facebook/react/views/imagehelper/ImageSource;)Z
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 2
    .line 3
    sget-object v0, Lcom/facebook/react/views/image/ReactImageView$WhenMappings;->$EnumSwitchMapping$1:[I

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    aget p0, v0, p0

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    if-eq p0, v0, :cond_0

    .line 13
    .line 14
    const/4 p1, 0x2

    .line 15
    if-eq p0, p1, :cond_1

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-static {p0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    const-string v1, "content"

    .line 27
    .line 28
    invoke-virtual {v1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    if-nez p0, :cond_1

    .line 33
    .line 34
    invoke-virtual {p1}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-static {p0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    const-string p1, "file"

    .line 43
    .line 44
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    if-nez p0, :cond_1

    .line 49
    .line 50
    :goto_0
    const/4 p0, 0x0

    .line 51
    return p0

    .line 52
    :cond_1
    return v0
.end method

.method private final updateViewForSelectedSource()V
    .locals 13

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-direct {p0, v0}, Lcom/facebook/react/views/image/ReactImageView;->shouldResize(Lcom/facebook/react/views/imagehelper/ImageSource;)Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-lez v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-lez v2, :cond_1

    .line 22
    .line 23
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->isTiled()Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-eqz v2, :cond_2

    .line 28
    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-lez v2, :cond_1

    .line 34
    .line 35
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    if-gtz v2, :cond_2

    .line 40
    .line 41
    :cond_1
    return-void

    .line 42
    :cond_2
    invoke-virtual {p0}, Lwh0;->getHierarchy()Luh0;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    check-cast v2, Lm01;

    .line 50
    .line 51
    iget-object v3, v2, Lm01;->b:Landroid/content/res/Resources;

    .line 52
    .line 53
    iget-object v4, v2, Lm01;->e:Lkq0;

    .line 54
    .line 55
    iget-object v5, p0, Lcom/facebook/react/views/image/ReactImageView;->scaleType:Lbi2;

    .line 56
    .line 57
    const-string v6, "Scale type cannot be null"

    .line 58
    .line 59
    invoke-static {v5, v6}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    const/4 v6, 0x2

    .line 63
    invoke-virtual {v2, v6}, Lm01;->f(I)Lzh2;

    .line 64
    .line 65
    .line 66
    move-result-object v7

    .line 67
    iget-object v8, v7, Lzh2;->W:Lbi2;

    .line 68
    .line 69
    invoke-static {v8, v5}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    move-result v8

    .line 73
    if-nez v8, :cond_3

    .line 74
    .line 75
    iput-object v5, v7, Lzh2;->W:Lbi2;

    .line 76
    .line 77
    invoke-virtual {v7}, Lzh2;->h()V

    .line 78
    .line 79
    .line 80
    invoke-virtual {v7}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 81
    .line 82
    .line 83
    :cond_3
    iget-object v5, p0, Lcom/facebook/react/views/image/ReactImageView;->defaultImageDrawable:Landroid/graphics/drawable/Drawable;

    .line 84
    .line 85
    const/4 v7, 0x1

    .line 86
    if-eqz v5, :cond_4

    .line 87
    .line 88
    iget-object v8, p0, Lcom/facebook/react/views/image/ReactImageView;->scaleType:Lbi2;

    .line 89
    .line 90
    iget-object v9, v2, Lm01;->c:Lrg2;

    .line 91
    .line 92
    invoke-static {v5, v9, v3}, Lfc3;->c(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 93
    .line 94
    .line 95
    move-result-object v5

    .line 96
    invoke-virtual {v2, v7}, Lm01;->e(I)Lmh0;

    .line 97
    .line 98
    .line 99
    move-result-object v9

    .line 100
    invoke-interface {v9, v5}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 101
    .line 102
    .line 103
    invoke-virtual {v2, v7}, Lm01;->f(I)Lzh2;

    .line 104
    .line 105
    .line 106
    move-result-object v5

    .line 107
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 108
    .line 109
    .line 110
    iget-object v9, v5, Lzh2;->W:Lbi2;

    .line 111
    .line 112
    invoke-static {v9, v8}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 113
    .line 114
    .line 115
    move-result v9

    .line 116
    if-nez v9, :cond_4

    .line 117
    .line 118
    iput-object v8, v5, Lzh2;->W:Lbi2;

    .line 119
    .line 120
    invoke-virtual {v5}, Lzh2;->h()V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v5}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 124
    .line 125
    .line 126
    :cond_4
    iget-object v5, p0, Lcom/facebook/react/views/image/ReactImageView;->loadingImageDrawable:Landroid/graphics/drawable/Drawable;

    .line 127
    .line 128
    if-eqz v5, :cond_5

    .line 129
    .line 130
    sget-object v8, Lci2;->b:Lci2;

    .line 131
    .line 132
    iget-object v9, v2, Lm01;->c:Lrg2;

    .line 133
    .line 134
    invoke-static {v5, v9, v3}, Lfc3;->c(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 135
    .line 136
    .line 137
    move-result-object v5

    .line 138
    invoke-virtual {v2, v7}, Lm01;->e(I)Lmh0;

    .line 139
    .line 140
    .line 141
    move-result-object v9

    .line 142
    invoke-interface {v9, v5}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 143
    .line 144
    .line 145
    invoke-virtual {v2, v7}, Lm01;->f(I)Lzh2;

    .line 146
    .line 147
    .line 148
    move-result-object v5

    .line 149
    iget-object v9, v5, Lzh2;->W:Lbi2;

    .line 150
    .line 151
    invoke-static {v9, v8}, Luu3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result v9

    .line 155
    if-nez v9, :cond_5

    .line 156
    .line 157
    iput-object v8, v5, Lzh2;->W:Lbi2;

    .line 158
    .line 159
    invoke-virtual {v5}, Lzh2;->h()V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v5}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 163
    .line 164
    .line 165
    :cond_5
    iget-object v5, v2, Lm01;->c:Lrg2;

    .line 166
    .line 167
    const/4 v8, 0x0

    .line 168
    if-eqz v5, :cond_e

    .line 169
    .line 170
    iget v9, p0, Lcom/facebook/react/views/image/ReactImageView;->overlayColor:I

    .line 171
    .line 172
    if-eqz v9, :cond_6

    .line 173
    .line 174
    iput v9, v5, Lrg2;->d:I

    .line 175
    .line 176
    iput v7, v5, Lrg2;->a:I

    .line 177
    .line 178
    goto :goto_0

    .line 179
    :cond_6
    iput v6, v5, Lrg2;->a:I

    .line 180
    .line 181
    :goto_0
    iput-object v5, v2, Lm01;->c:Lrg2;

    .line 182
    .line 183
    iget-object v9, v2, Lm01;->d:Lbg2;

    .line 184
    .line 185
    sget-object v10, Lfc3;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 186
    .line 187
    invoke-interface {v9}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 188
    .line 189
    .line 190
    move-result-object v11

    .line 191
    iget v12, v5, Lrg2;->a:I

    .line 192
    .line 193
    if-ne v12, v7, :cond_8

    .line 194
    .line 195
    instance-of v12, v11, Log2;

    .line 196
    .line 197
    if-eqz v12, :cond_7

    .line 198
    .line 199
    check-cast v11, Log2;

    .line 200
    .line 201
    invoke-static {v11, v5}, Lfc3;->b(Ljg2;Lrg2;)V

    .line 202
    .line 203
    .line 204
    iget v5, v5, Lrg2;->d:I

    .line 205
    .line 206
    iput v5, v11, Log2;->e0:I

    .line 207
    .line 208
    invoke-virtual {v11}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 209
    .line 210
    .line 211
    goto :goto_1

    .line 212
    :cond_7
    invoke-interface {v9, v10}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 213
    .line 214
    .line 215
    move-result-object v10

    .line 216
    invoke-static {v10, v5}, Lfc3;->d(Landroid/graphics/drawable/Drawable;Lrg2;)Landroid/graphics/drawable/Drawable;

    .line 217
    .line 218
    .line 219
    move-result-object v5

    .line 220
    invoke-interface {v9, v5}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 221
    .line 222
    .line 223
    goto :goto_1

    .line 224
    :cond_8
    instance-of v5, v11, Log2;

    .line 225
    .line 226
    if-eqz v5, :cond_9

    .line 227
    .line 228
    check-cast v11, Log2;

    .line 229
    .line 230
    invoke-virtual {v11, v10}, Lmv0;->setCurrent(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 231
    .line 232
    .line 233
    move-result-object v5

    .line 234
    invoke-interface {v9, v5}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 235
    .line 236
    .line 237
    const/4 v5, 0x0

    .line 238
    invoke-virtual {v10, v5}, Landroid/graphics/drawable/Drawable;->setCallback(Landroid/graphics/drawable/Drawable$Callback;)V

    .line 239
    .line 240
    .line 241
    :cond_9
    :goto_1
    move v5, v8

    .line 242
    :goto_2
    iget-object v9, v4, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 243
    .line 244
    array-length v9, v9

    .line 245
    if-ge v5, v9, :cond_e

    .line 246
    .line 247
    invoke-virtual {v2, v5}, Lm01;->e(I)Lmh0;

    .line 248
    .line 249
    .line 250
    move-result-object v9

    .line 251
    iget-object v10, v2, Lm01;->c:Lrg2;

    .line 252
    .line 253
    :goto_3
    invoke-interface {v9}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 254
    .line 255
    .line 256
    move-result-object v11

    .line 257
    if-eq v11, v9, :cond_a

    .line 258
    .line 259
    instance-of v12, v11, Lmh0;

    .line 260
    .line 261
    if-eqz v12, :cond_a

    .line 262
    .line 263
    move-object v9, v11

    .line 264
    check-cast v9, Lmh0;

    .line 265
    .line 266
    goto :goto_3

    .line 267
    :cond_a
    invoke-interface {v9}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 268
    .line 269
    .line 270
    move-result-object v11

    .line 271
    if-eqz v10, :cond_c

    .line 272
    .line 273
    iget v12, v10, Lrg2;->a:I

    .line 274
    .line 275
    if-ne v12, v6, :cond_c

    .line 276
    .line 277
    instance-of v12, v11, Ljg2;

    .line 278
    .line 279
    if-eqz v12, :cond_b

    .line 280
    .line 281
    check-cast v11, Ljg2;

    .line 282
    .line 283
    invoke-static {v11, v10}, Lfc3;->b(Ljg2;Lrg2;)V

    .line 284
    .line 285
    .line 286
    goto :goto_4

    .line 287
    :cond_b
    if-eqz v11, :cond_d

    .line 288
    .line 289
    sget-object v12, Lfc3;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 290
    .line 291
    invoke-interface {v9, v12}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 292
    .line 293
    .line 294
    invoke-static {v11, v10, v3}, Lfc3;->a(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 295
    .line 296
    .line 297
    move-result-object v10

    .line 298
    invoke-interface {v9, v10}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 299
    .line 300
    .line 301
    goto :goto_4

    .line 302
    :cond_c
    instance-of v9, v11, Ljg2;

    .line 303
    .line 304
    if-eqz v9, :cond_d

    .line 305
    .line 306
    check-cast v11, Ljg2;

    .line 307
    .line 308
    invoke-interface {v11, v8}, Ljg2;->a(Z)V

    .line 309
    .line 310
    .line 311
    invoke-interface {v11}, Ljg2;->b()V

    .line 312
    .line 313
    .line 314
    const/4 v9, 0x0

    .line 315
    invoke-interface {v11, v8, v9}, Ljg2;->setBorder(IF)V

    .line 316
    .line 317
    .line 318
    invoke-interface {v11, v9}, Ljg2;->e(F)V

    .line 319
    .line 320
    .line 321
    invoke-interface {v11}, Ljg2;->f()V

    .line 322
    .line 323
    .line 324
    invoke-interface {v11, v8}, Ljg2;->c(Z)V

    .line 325
    .line 326
    .line 327
    sget v9, Lkg2;->z0:I

    .line 328
    .line 329
    invoke-interface {v11}, Ljg2;->d()V

    .line 330
    .line 331
    .line 332
    :cond_d
    :goto_4
    add-int/lit8 v5, v5, 0x1

    .line 333
    .line 334
    goto :goto_2

    .line 335
    :cond_e
    iget v2, p0, Lcom/facebook/react/views/image/ReactImageView;->fadeDurationMs:I

    .line 336
    .line 337
    if-gez v2, :cond_10

    .line 338
    .line 339
    invoke-virtual {v0}, Lcom/facebook/react/views/imagehelper/ImageSource;->isResource()Z

    .line 340
    .line 341
    .line 342
    move-result v0

    .line 343
    if-eqz v0, :cond_f

    .line 344
    .line 345
    move v2, v8

    .line 346
    goto :goto_5

    .line 347
    :cond_f
    const/16 v2, 0x12c

    .line 348
    .line 349
    :cond_10
    :goto_5
    iput v2, v4, Lkq0;->h0:I

    .line 350
    .line 351
    iget-byte v0, v4, Lkq0;->g0:B

    .line 352
    .line 353
    if-ne v0, v7, :cond_11

    .line 354
    .line 355
    iput-byte v8, v4, Lkq0;->g0:B

    .line 356
    .line 357
    :cond_11
    invoke-direct {p0, v1}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateViewFromRequest(Z)V

    .line 358
    .line 359
    .line 360
    iput-boolean v8, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 361
    .line 362
    return-void
.end method

.method private final warnImageSource(Ljava/lang/String;)V
    .locals 2

    .line 1
    sget-boolean v0, Lcom/facebook/react/common/build/ReactBuildConfig;->DEBUG:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeNewArchitectureFeatureFlags;->enableBridgelessArchitecture()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast p0, Lcom/facebook/react/bridge/ReactContext;

    .line 19
    .line 20
    new-instance v0, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    const-string v1, "ReactImageView: Image source \""

    .line 23
    .line 24
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string p1, "\" doesn\'t exist"

    .line 31
    .line 32
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    invoke-static {p0, p1}, Lcom/facebook/react/util/RNLog;->w(Lcom/facebook/react/bridge/ReactContext;Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    :cond_0
    return-void
.end method


# virtual methods
.method public final getImageSource$ReactAndroid()Lcom/facebook/react/views/imagehelper/ImageSource;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 2
    .line 3
    return-object p0
.end method

.method public hasOverlappingRendering()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final maybeUpdateView()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->hasMultipleSources()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-lez v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-gtz v0, :cond_1

    .line 22
    .line 23
    :cond_0
    return-void

    .line 24
    :cond_1
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->setSourceImage()V

    .line 25
    .line 26
    .line 27
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->updateViewForSelectedSource()V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lr2;

    .line 5
    .line 6
    const/16 v1, 0x16

    .line 7
    .line 8
    invoke-direct {v0, p0, p1, v1}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    invoke-static {p0, p1, v0}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->clipToPaddingBoxWithAntiAliasing(Landroid/view/View;Landroid/graphics/Canvas;Lsy0;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public onSizeChanged(IIII)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3, p4}, Landroid/view/View;->onSizeChanged(IIII)V

    .line 2
    .line 3
    .line 4
    if-lez p1, :cond_1

    .line 5
    .line 6
    if-lez p2, :cond_1

    .line 7
    .line 8
    iget-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->hasMultipleSources()Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    if-nez p1, :cond_0

    .line 17
    .line 18
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->isTiled()Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    const/4 p1, 0x0

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 p1, 0x1

    .line 27
    :goto_0
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 28
    .line 29
    invoke-virtual {p0}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateView()V

    .line 30
    .line 31
    .line 32
    :cond_1
    return-void
.end method

.method public setBackgroundColor(I)V
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBackgroundColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final setBlurRadius(F)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    float-to-int p1, p1

    .line 8
    div-int/lit8 p1, p1, 0x2

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    new-instance v0, Lmg1;

    .line 15
    .line 16
    invoke-direct {v0, p1}, Lmg1;-><init>(I)V

    .line 17
    .line 18
    .line 19
    move-object p1, v0

    .line 20
    :goto_0
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->iterativeBoxBlurPostProcessor:Lmg1;

    .line 21
    .line 22
    const/4 p1, 0x1

    .line 23
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 24
    .line 25
    return-void
.end method

.method public final setBorderColor(I)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-static {p0, v0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderColor(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Integer;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setBorderRadius(F)V
    .locals 2

    .line 33
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    move-result v0

    if-eqz v0, :cond_0

    const/4 p1, 0x0

    goto :goto_0

    .line 34
    :cond_0
    new-instance v0, Lcom/facebook/react/uimanager/LengthPercentage;

    sget-object v1, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    invoke-virtual {v1, p1}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    move-result p1

    sget-object v1, Lcom/facebook/react/uimanager/LengthPercentageType;->POINT:Lcom/facebook/react/uimanager/LengthPercentageType;

    invoke-direct {v0, p1, v1}, Lcom/facebook/react/uimanager/LengthPercentage;-><init>(FLcom/facebook/react/uimanager/LengthPercentageType;)V

    move-object p1, v0

    .line 35
    :goto_0
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->BORDER_RADIUS:Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    invoke-static {p0, v0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderRadius(Landroid/view/View;Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V

    return-void
.end method

.method public final setBorderRadius(FI)V
    .locals 2

    .line 1
    invoke-static {p1}, Ljava/lang/Float;->isNaN(F)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 p1, 0x0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    new-instance v0, Lcom/facebook/react/uimanager/LengthPercentage;

    .line 10
    .line 11
    sget-object v1, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 12
    .line 13
    invoke-virtual {v1, p1}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    sget-object v1, Lcom/facebook/react/uimanager/LengthPercentageType;->POINT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 18
    .line 19
    invoke-direct {v0, p1, v1}, Lcom/facebook/react/uimanager/LengthPercentage;-><init>(FLcom/facebook/react/uimanager/LengthPercentageType;)V

    .line 20
    .line 21
    .line 22
    move-object p1, v0

    .line 23
    :goto_0
    invoke-static {}, Lcom/facebook/react/uimanager/style/BorderRadiusProp;->values()[Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    aget-object p2, v0, p2

    .line 28
    .line 29
    invoke-static {p0, p2, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderRadius(Landroid/view/View;Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public final setBorderWidth(F)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-static {p0, v0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBorderWidth(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;Ljava/lang/Float;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setControllerListener(Lw60;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/common/annotations/VisibleForTesting;
    .end annotation

    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lw60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->controllerForTesting:Lw60;

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/views/image/ReactImageView;->maybeUpdateView()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setDefaultSource(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-static {v0, p1}, Lcom/facebook/react/views/imagehelper/ResourceDrawableIdHelper;->getResourceDrawable(Landroid/content/Context;Ljava/lang/String;)Landroid/graphics/drawable/Drawable;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->defaultImageDrawable:Landroid/graphics/drawable/Drawable;

    .line 13
    .line 14
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->defaultImageDrawable:Landroid/graphics/drawable/Drawable;

    .line 21
    .line 22
    const/4 p1, 0x1

    .line 23
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 24
    .line 25
    :cond_0
    return-void
.end method

.method public final setFadeDuration(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/image/ReactImageView;->fadeDurationMs:I

    .line 2
    .line 3
    return-void
.end method

.method public final setHeaders(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setImageSource$ReactAndroid(Lcom/facebook/react/views/imagehelper/ImageSource;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->imageSource:Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 2
    .line 3
    return-void
.end method

.method public final setLoadingIndicatorSource(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-static {v0, p1}, Lcom/facebook/react/views/imagehelper/ResourceDrawableIdHelper;->getResourceDrawable(Landroid/content/Context;Ljava/lang/String;)Landroid/graphics/drawable/Drawable;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    new-instance v0, Lmd;

    .line 15
    .line 16
    const/16 v1, 0x3e8

    .line 17
    .line 18
    invoke-direct {v0, p1, v1}, Lmd;-><init>(Landroid/graphics/drawable/Drawable;I)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 v0, 0x0

    .line 23
    :goto_0
    iget-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->loadingImageDrawable:Landroid/graphics/drawable/Drawable;

    .line 24
    .line 25
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    if-nez p1, :cond_1

    .line 30
    .line 31
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->loadingImageDrawable:Landroid/graphics/drawable/Drawable;

    .line 32
    .line 33
    const/4 p1, 0x1

    .line 34
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 35
    .line 36
    :cond_1
    return-void
.end method

.method public final setOverlayColor(I)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/facebook/react/views/image/ReactImageView;->overlayColor:I

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lcom/facebook/react/views/image/ReactImageView;->overlayColor:I

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public final setProgressiveRenderingEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->progressiveRenderingEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setResizeMethod(Lcom/facebook/react/views/image/ImageResizeMethod;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 5
    .line 6
    if-eq v0, p1, :cond_0

    .line 7
    .line 8
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMethod:Lcom/facebook/react/views/image/ImageResizeMethod;

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public final setResizeMultiplier(F)V
    .locals 4

    .line 1
    iget v0, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMultiplier:F

    .line 2
    .line 3
    sub-float/2addr v0, p1

    .line 4
    float-to-double v0, v0

    .line 5
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    const-wide v2, 0x3f1a36e2e0000000L    # 9.999999747378752E-5

    .line 10
    .line 11
    .line 12
    .line 13
    .line 14
    cmpl-double v0, v0, v2

    .line 15
    .line 16
    if-lez v0, :cond_0

    .line 17
    .line 18
    iput p1, p0, Lcom/facebook/react/views/image/ReactImageView;->resizeMultiplier:F

    .line 19
    .line 20
    const/4 p1, 0x1

    .line 21
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final setScaleType(Lbi2;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->scaleType:Lbi2;

    .line 5
    .line 6
    if-eq v0, p1, :cond_0

    .line 7
    .line 8
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->scaleType:Lbi2;

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public final setShouldNotifyLoadEvents(Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    move v0, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    :goto_0
    if-ne p1, v0, :cond_1

    .line 10
    .line 11
    return-void

    .line 12
    :cond_1
    if-nez p1, :cond_2

    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 16
    .line 17
    goto :goto_1

    .line 18
    :cond_2
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    check-cast p1, Lcom/facebook/react/bridge/ReactContext;

    .line 26
    .line 27
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcher(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    new-instance v0, Lcom/facebook/react/views/image/ReactImageView$setShouldNotifyLoadEvents$1;

    .line 32
    .line 33
    invoke-direct {v0, p1, p0}, Lcom/facebook/react/views/image/ReactImageView$setShouldNotifyLoadEvents$1;-><init>(Lcom/facebook/react/uimanager/events/EventDispatcher;Lcom/facebook/react/views/image/ReactImageView;)V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->downloadListener:Lcom/facebook/react/views/image/ReactImageDownloadListener;

    .line 37
    .line 38
    :goto_1
    iput-boolean v1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 39
    .line 40
    return-void
.end method

.method public final setSource(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    new-instance v2, Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 8
    .line 9
    .line 10
    const/4 v3, 0x1

    .line 11
    if-eqz v1, :cond_5

    .line 12
    .line 13
    invoke-interface {v1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 14
    .line 15
    .line 16
    move-result v4

    .line 17
    if-eqz v4, :cond_5

    .line 18
    .line 19
    invoke-interface {v1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    const-string v5, "cache"

    .line 24
    .line 25
    const/4 v6, 0x0

    .line 26
    const-string v7, "uri"

    .line 27
    .line 28
    if-ne v4, v3, :cond_2

    .line 29
    .line 30
    invoke-interface {v1, v6}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    if-eqz v1, :cond_1

    .line 35
    .line 36
    invoke-interface {v1, v5}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    invoke-direct {v0, v4}, Lcom/facebook/react/views/image/ReactImageView;->computeCacheControl(Ljava/lang/String;)Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 41
    .line 42
    .line 43
    move-result-object v15

    .line 44
    new-instance v8, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 45
    .line 46
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 47
    .line 48
    .line 49
    move-result-object v9

    .line 50
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    invoke-interface {v1, v7}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v10

    .line 57
    const/16 v16, 0xc

    .line 58
    .line 59
    const/16 v17, 0x0

    .line 60
    .line 61
    const-wide/16 v11, 0x0

    .line 62
    .line 63
    const-wide/16 v13, 0x0

    .line 64
    .line 65
    invoke-direct/range {v8 .. v17}, Lcom/facebook/react/views/imagehelper/ImageSource;-><init>(Landroid/content/Context;Ljava/lang/String;DDLcom/facebook/react/modules/fresco/ImageCacheControl;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 66
    .line 67
    .line 68
    sget-object v4, Landroid/net/Uri;->EMPTY:Landroid/net/Uri;

    .line 69
    .line 70
    invoke-virtual {v8}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 71
    .line 72
    .line 73
    move-result-object v5

    .line 74
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-eqz v4, :cond_0

    .line 79
    .line 80
    invoke-interface {v1, v7}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v1

    .line 84
    invoke-direct {v0, v1}, Lcom/facebook/react/views/image/ReactImageView;->warnImageSource(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    sget-object v1, Lcom/facebook/react/views/imagehelper/ImageSource;->Companion:Lcom/facebook/react/views/imagehelper/ImageSource$Companion;

    .line 88
    .line 89
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v1, v4}, Lcom/facebook/react/views/imagehelper/ImageSource$Companion;->getTransparentBitmapImageSource(Landroid/content/Context;)Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 97
    .line 98
    .line 99
    move-result-object v8

    .line 100
    :cond_0
    invoke-interface {v2, v8}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    goto :goto_1

    .line 104
    :cond_1
    const-string v0, "Required value was null."

    .line 105
    .line 106
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :cond_2
    invoke-interface {v1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 111
    .line 112
    .line 113
    move-result v4

    .line 114
    :goto_0
    if-ge v6, v4, :cond_6

    .line 115
    .line 116
    invoke-interface {v1, v6}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 117
    .line 118
    .line 119
    move-result-object v8

    .line 120
    if-eqz v8, :cond_4

    .line 121
    .line 122
    invoke-interface {v8, v5}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v9

    .line 126
    invoke-direct {v0, v9}, Lcom/facebook/react/views/image/ReactImageView;->computeCacheControl(Ljava/lang/String;)Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 127
    .line 128
    .line 129
    move-result-object v17

    .line 130
    new-instance v10, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 131
    .line 132
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 133
    .line 134
    .line 135
    move-result-object v11

    .line 136
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 137
    .line 138
    .line 139
    invoke-interface {v8, v7}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v12

    .line 143
    const-string v9, "width"

    .line 144
    .line 145
    invoke-interface {v8, v9}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 146
    .line 147
    .line 148
    move-result-wide v13

    .line 149
    const-string v9, "height"

    .line 150
    .line 151
    invoke-interface {v8, v9}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 152
    .line 153
    .line 154
    move-result-wide v15

    .line 155
    invoke-direct/range {v10 .. v17}, Lcom/facebook/react/views/imagehelper/ImageSource;-><init>(Landroid/content/Context;Ljava/lang/String;DDLcom/facebook/react/modules/fresco/ImageCacheControl;)V

    .line 156
    .line 157
    .line 158
    sget-object v9, Landroid/net/Uri;->EMPTY:Landroid/net/Uri;

    .line 159
    .line 160
    invoke-virtual {v10}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 161
    .line 162
    .line 163
    move-result-object v11

    .line 164
    invoke-static {v9, v11}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result v9

    .line 168
    if-eqz v9, :cond_3

    .line 169
    .line 170
    invoke-interface {v8, v7}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v8

    .line 174
    invoke-direct {v0, v8}, Lcom/facebook/react/views/image/ReactImageView;->warnImageSource(Ljava/lang/String;)V

    .line 175
    .line 176
    .line 177
    sget-object v8, Lcom/facebook/react/views/imagehelper/ImageSource;->Companion:Lcom/facebook/react/views/imagehelper/ImageSource$Companion;

    .line 178
    .line 179
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 180
    .line 181
    .line 182
    move-result-object v9

    .line 183
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 184
    .line 185
    .line 186
    invoke-virtual {v8, v9}, Lcom/facebook/react/views/imagehelper/ImageSource$Companion;->getTransparentBitmapImageSource(Landroid/content/Context;)Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 187
    .line 188
    .line 189
    move-result-object v10

    .line 190
    :cond_3
    invoke-interface {v2, v10}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 191
    .line 192
    .line 193
    :cond_4
    add-int/lit8 v6, v6, 0x1

    .line 194
    .line 195
    goto :goto_0

    .line 196
    :cond_5
    sget-object v1, Lcom/facebook/react/views/imagehelper/ImageSource;->Companion:Lcom/facebook/react/views/imagehelper/ImageSource$Companion;

    .line 197
    .line 198
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 199
    .line 200
    .line 201
    move-result-object v4

    .line 202
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 203
    .line 204
    .line 205
    invoke-virtual {v1, v4}, Lcom/facebook/react/views/imagehelper/ImageSource$Companion;->getTransparentBitmapImageSource(Landroid/content/Context;)Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 206
    .line 207
    .line 208
    move-result-object v1

    .line 209
    invoke-interface {v2, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    :cond_6
    :goto_1
    iget-object v1, v0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 213
    .line 214
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 215
    .line 216
    .line 217
    move-result v1

    .line 218
    if-eqz v1, :cond_7

    .line 219
    .line 220
    return-void

    .line 221
    :cond_7
    iget-object v1, v0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 222
    .line 223
    invoke-interface {v1}, Ljava/util/List;->clear()V

    .line 224
    .line 225
    .line 226
    iget-object v1, v0, Lcom/facebook/react/views/image/ReactImageView;->sources:Ljava/util/List;

    .line 227
    .line 228
    invoke-interface {v1, v2}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 229
    .line 230
    .line 231
    iput-boolean v3, v0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 232
    .line 233
    return-void
.end method

.method public final setTileMode(Landroid/graphics/Shader$TileMode;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->tileMode:Landroid/graphics/Shader$TileMode;

    .line 5
    .line 6
    if-eq v0, p1, :cond_1

    .line 7
    .line 8
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->tileMode:Landroid/graphics/Shader$TileMode;

    .line 9
    .line 10
    invoke-direct {p0}, Lcom/facebook/react/views/image/ReactImageView;->isTiled()Z

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    if-eqz p1, :cond_0

    .line 15
    .line 16
    new-instance p1, Lcom/facebook/react/views/image/ReactImageView$TilePostprocessor;

    .line 17
    .line 18
    invoke-direct {p1, p0}, Lcom/facebook/react/views/image/ReactImageView$TilePostprocessor;-><init>(Lcom/facebook/react/views/image/ReactImageView;)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p1, 0x0

    .line 23
    :goto_0
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->tilePostprocessor:Lcom/facebook/react/views/image/ReactImageView$TilePostprocessor;

    .line 24
    .line 25
    const/4 p1, 0x1

    .line 26
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 27
    .line 28
    :cond_1
    return-void
.end method

.method public final updateCallerContext(Ljava/lang/Object;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/image/ReactImageView;->callerContext:Ljava/lang/Object;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/views/image/ReactImageView;->callerContext:Ljava/lang/Object;

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    iput-boolean p1, p0, Lcom/facebook/react/views/image/ReactImageView;->isDirty:Z

    .line 13
    .line 14
    :cond_0
    return-void
.end method
