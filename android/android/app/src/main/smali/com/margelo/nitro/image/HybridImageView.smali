.class public final Lcom/margelo/nitro/image/HybridImageView;
.super Lcom/margelo/nitro/image/HybridNitroImageViewSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkc2;


# static fields
.field public static final Companion:La81;

.field private static final TAG:Ljava/lang/String; = "HybridImageView"


# instance fields
.field private image:Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

.field private final imageView:Le80;

.field private recyclingKey:Ljava/lang/String;

.field private resetImageBeforeLoad:Z

.field private resizeMode:Lcom/margelo/nitro/image/ResizeMode;

.field private final uiScope:Lp70;

.field private final view:Landroid/view/View;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, La81;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/HybridImageView;->Companion:La81;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridNitroImageViewSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    sget-object v0, Lhg0;->a:Lec0;

    .line 8
    .line 9
    sget-object v0, Lqo1;->a:Lu21;

    .line 10
    .line 11
    iget-object v0, v0, Lu21;->a0:Lu21;

    .line 12
    .line 13
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    iput-object v0, p0, Lcom/margelo/nitro/image/HybridImageView;->uiScope:Lp70;

    .line 18
    .line 19
    new-instance v0, Le80;

    .line 20
    .line 21
    new-instance v1, Lj;

    .line 22
    .line 23
    const/16 v2, 0xf

    .line 24
    .line 25
    invoke-direct {v1, p0, v2}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 26
    .line 27
    .line 28
    invoke-direct {v0, p1, v1}, Le80;-><init>(Landroid/content/Context;Lj;)V

    .line 29
    .line 30
    .line 31
    iput-object v0, p0, Lcom/margelo/nitro/image/HybridImageView;->imageView:Le80;

    .line 32
    .line 33
    iput-object v0, p0, Lcom/margelo/nitro/image/HybridImageView;->view:Landroid/view/View;

    .line 34
    .line 35
    sget-object p1, Lcom/margelo/nitro/image/ResizeMode;->CONTAIN:Lcom/margelo/nitro/image/ResizeMode;

    .line 36
    .line 37
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageView;->resizeMode:Lcom/margelo/nitro/image/ResizeMode;

    .line 38
    .line 39
    return-void
.end method

.method public static final synthetic access$updateImage(Lcom/margelo/nitro/image/HybridImageView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageView;->updateImage()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$updateResizeMode(Lcom/margelo/nitro/image/HybridImageView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageView;->updateResizeMode()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final imageView$lambda$0(Lcom/margelo/nitro/image/HybridImageView;Z)Ln13;
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageView;->onAppear()V

    .line 4
    .line 5
    .line 6
    goto :goto_0

    .line 7
    :cond_0
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageView;->onDisappear()V

    .line 8
    .line 9
    .line 10
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method public static synthetic l(Lcom/margelo/nitro/image/HybridImageView;Z)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageView;->imageView$lambda$0(Lcom/margelo/nitro/image/HybridImageView;Z)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final onAppear()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageView;->getImage()Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_4

    .line 6
    .line 7
    instance-of v1, v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object v0, v2

    .line 16
    :goto_0
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;->a()Lcom/margelo/nitro/image/HybridImageLoaderSpec;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    if-nez v0, :cond_2

    .line 23
    .line 24
    :cond_1
    move-object v0, v2

    .line 25
    :cond_2
    if-eqz v0, :cond_4

    .line 26
    .line 27
    :try_start_0
    iget-boolean v1, p0, Lcom/margelo/nitro/image/HybridImageView;->resetImageBeforeLoad:Z

    .line 28
    .line 29
    if-eqz v1, :cond_3

    .line 30
    .line 31
    iget-object v1, p0, Lcom/margelo/nitro/image/HybridImageView;->imageView:Le80;

    .line 32
    .line 33
    invoke-virtual {v1, v2}, Lt8;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 34
    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    iput-boolean v1, p0, Lcom/margelo/nitro/image/HybridImageView;->resetImageBeforeLoad:Z

    .line 38
    .line 39
    :cond_3
    invoke-virtual {v0, p0}, Lcom/margelo/nitro/image/HybridImageLoaderSpec;->requestImage(Lcom/margelo/nitro/image/HybridNitroImageViewSpec;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :catchall_0
    move-exception p0

    .line 44
    const-string v0, "HybridImageView"

    .line 45
    .line 46
    const-string v1, "Failed to request Image!"

    .line 47
    .line 48
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 49
    .line 50
    .line 51
    :cond_4
    return-void
.end method

.method private final onDisappear()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageView;->getImage()Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    instance-of v1, v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object v0, v2

    .line 16
    :goto_0
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;->a()Lcom/margelo/nitro/image/HybridImageLoaderSpec;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    move-object v2, v0

    .line 25
    :cond_1
    if-eqz v2, :cond_2

    .line 26
    .line 27
    :try_start_0
    invoke-virtual {v2, p0}, Lcom/margelo/nitro/image/HybridImageLoaderSpec;->dropImage(Lcom/margelo/nitro/image/HybridNitroImageViewSpec;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :catchall_0
    move-exception p0

    .line 32
    const-string v0, "HybridImageView"

    .line 33
    .line 34
    const-string v1, "Failed to drop Image!"

    .line 35
    .line 36
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 37
    .line 38
    .line 39
    :cond_2
    return-void
.end method

.method private final updateImage()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageView;->getImage()Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_3

    .line 6
    .line 7
    instance-of v1, v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$First;

    .line 8
    .line 9
    if-eqz v1, :cond_1

    .line 10
    .line 11
    check-cast v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$First;

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$First;->a()Lcom/margelo/nitro/image/HybridImageSpec;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    instance-of v1, v0, Lcom/margelo/nitro/image/HybridImage;

    .line 18
    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->imageView:Le80;

    .line 22
    .line 23
    check-cast v0, Lcom/margelo/nitro/image/HybridImage;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/margelo/nitro/image/HybridImage;->getBitmap()Landroid/graphics/Bitmap;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-virtual {p0, v0}, Lt8;->setImageBitmap(Landroid/graphics/Bitmap;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_0
    const-string p0, "Image is a different type than HybridImage!"

    .line 34
    .line 35
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_1
    instance-of v1, v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;

    .line 40
    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageView;->onAppear()V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_2
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    const/4 p0, 0x0

    .line 51
    throw p0

    .line 52
    :cond_3
    return-void
.end method

.method private final updateResizeMode()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/image/HybridImageView;->imageView:Le80;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageView;->getResizeMode()Lcom/margelo/nitro/image/ResizeMode;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/4 v1, -0x1

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    move v2, v1

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    sget-object v2, Lb81;->a:[I

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    aget v2, v2, v3

    .line 19
    .line 20
    :goto_0
    if-eq v2, v1, :cond_5

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    if-eq v2, v1, :cond_4

    .line 24
    .line 25
    const/4 v1, 0x2

    .line 26
    if-eq v2, v1, :cond_3

    .line 27
    .line 28
    const/4 v1, 0x3

    .line 29
    if-eq v2, v1, :cond_2

    .line 30
    .line 31
    const/4 v1, 0x4

    .line 32
    if-ne v2, v1, :cond_1

    .line 33
    .line 34
    sget-object p0, Landroid/widget/ImageView$ScaleType;->CENTER:Landroid/widget/ImageView$ScaleType;

    .line 35
    .line 36
    goto :goto_1

    .line 37
    :cond_1
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    const/4 p0, 0x0

    .line 41
    throw p0

    .line 42
    :cond_2
    sget-object p0, Landroid/widget/ImageView$ScaleType;->FIT_XY:Landroid/widget/ImageView$ScaleType;

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_3
    sget-object p0, Landroid/widget/ImageView$ScaleType;->FIT_CENTER:Landroid/widget/ImageView$ScaleType;

    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_4
    sget-object p0, Landroid/widget/ImageView$ScaleType;->CENTER_CROP:Landroid/widget/ImageView$ScaleType;

    .line 49
    .line 50
    goto :goto_1

    .line 51
    :cond_5
    sget-object p0, Landroid/widget/ImageView$ScaleType;->CENTER_CROP:Landroid/widget/ImageView$ScaleType;

    .line 52
    .line 53
    :goto_1
    invoke-virtual {v0, p0}, Landroid/widget/ImageView;->setScaleType(Landroid/widget/ImageView$ScaleType;)V

    .line 54
    .line 55
    .line 56
    return-void
.end method


# virtual methods
.method public getImage()Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->image:Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getImageView()Le80;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->imageView:Le80;

    .line 2
    .line 3
    return-object p0
.end method

.method public getRecyclingKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->recyclingKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getResizeMode()Lcom/margelo/nitro/image/ResizeMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->resizeMode:Lcom/margelo/nitro/image/ResizeMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public getView()Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->view:Landroid/view/View;

    .line 2
    .line 3
    return-object p0
.end method

.method public prepareForRecycle()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageView;->onDisappear()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-virtual {p0, v0}, Lcom/margelo/nitro/image/HybridImageView;->setImage(Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, v0}, Lcom/margelo/nitro/image/HybridImageView;->setRecyclingKey(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    sget-object v1, Lcom/margelo/nitro/image/ResizeMode;->CONTAIN:Lcom/margelo/nitro/image/ResizeMode;

    .line 12
    .line 13
    invoke-virtual {p0, v1}, Lcom/margelo/nitro/image/HybridImageView;->setResizeMode(Lcom/margelo/nitro/image/ResizeMode;)V

    .line 14
    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    iput-boolean v1, p0, Lcom/margelo/nitro/image/HybridImageView;->resetImageBeforeLoad:Z

    .line 18
    .line 19
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageView;->imageView:Le80;

    .line 20
    .line 21
    invoke-virtual {p0, v0}, Lt8;->setImageBitmap(Landroid/graphics/Bitmap;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public setImage(Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;)V
    .locals 3

    .line 1
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageView;->image:Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    .line 2
    .line 3
    iget-object p1, p0, Lcom/margelo/nitro/image/HybridImageView;->uiScope:Lp70;

    .line 4
    .line 5
    new-instance v0, Lu71;

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v0, p0, v2, v1}, Lu71;-><init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x3

    .line 13
    invoke-static {p1, v2, v2, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public setRecyclingKey(Ljava/lang/String;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/image/HybridImageView;->recyclingKey:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    xor-int/lit8 v0, v0, 0x1

    .line 8
    .line 9
    iput-boolean v0, p0, Lcom/margelo/nitro/image/HybridImageView;->resetImageBeforeLoad:Z

    .line 10
    .line 11
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageView;->recyclingKey:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public setResizeMode(Lcom/margelo/nitro/image/ResizeMode;)V
    .locals 3

    .line 1
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageView;->resizeMode:Lcom/margelo/nitro/image/ResizeMode;

    .line 2
    .line 3
    iget-object p1, p0, Lcom/margelo/nitro/image/HybridImageView;->uiScope:Lp70;

    .line 4
    .line 5
    new-instance v0, Lu71;

    .line 6
    .line 7
    const/4 v1, 0x2

    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v0, p0, v2, v1}, Lu71;-><init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x3

    .line 13
    invoke-static {p1, v2, v2, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 14
    .line 15
    .line 16
    return-void
.end method
