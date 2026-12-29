.class Lcom/horcrux/svg/PathView;
.super Lcom/horcrux/svg/RenderableView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private mPath:Landroid/graphics/Path;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/horcrux/svg/RenderableView;-><init>(Lcom/facebook/react/bridge/ReactContext;)V

    .line 2
    .line 3
    .line 4
    iget p1, p0, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 5
    .line 6
    sput p1, Lcom/horcrux/svg/PathParser;->mScale:F

    .line 7
    .line 8
    new-instance p1, Landroid/graphics/Path;

    .line 9
    .line 10
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/horcrux/svg/PathView;->mPath:Landroid/graphics/Path;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public getPath(Landroid/graphics/Canvas;Landroid/graphics/Paint;)Landroid/graphics/Path;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/horcrux/svg/PathView;->mPath:Landroid/graphics/Path;

    .line 2
    .line 3
    return-object p0
.end method

.method public setD(Ljava/lang/String;)V
    .locals 12

    .line 1
    invoke-static {p1}, Lcom/horcrux/svg/PathParser;->parse(Ljava/lang/String;)Landroid/graphics/Path;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iput-object p1, p0, Lcom/horcrux/svg/PathView;->mPath:Landroid/graphics/Path;

    .line 6
    .line 7
    sget-object p1, Lcom/horcrux/svg/PathParser;->elements:Ljava/util/ArrayList;

    .line 8
    .line 9
    iput-object p1, p0, Lcom/horcrux/svg/VirtualView;->elements:Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/4 v1, 0x0

    .line 16
    move v2, v1

    .line 17
    :cond_0
    if-ge v2, v0, :cond_1

    .line 18
    .line 19
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    add-int/lit8 v2, v2, 0x1

    .line 24
    .line 25
    check-cast v3, Lcom/horcrux/svg/PathElement;

    .line 26
    .line 27
    iget-object v3, v3, Lcom/horcrux/svg/PathElement;->points:[Lcom/horcrux/svg/Point;

    .line 28
    .line 29
    array-length v4, v3

    .line 30
    move v5, v1

    .line 31
    :goto_0
    if-ge v5, v4, :cond_0

    .line 32
    .line 33
    aget-object v6, v3, v5

    .line 34
    .line 35
    iget-wide v7, v6, Lcom/horcrux/svg/Point;->x:D

    .line 36
    .line 37
    iget v9, p0, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 38
    .line 39
    float-to-double v10, v9

    .line 40
    mul-double/2addr v7, v10

    .line 41
    iput-wide v7, v6, Lcom/horcrux/svg/Point;->x:D

    .line 42
    .line 43
    iget-wide v7, v6, Lcom/horcrux/svg/Point;->y:D

    .line 44
    .line 45
    float-to-double v9, v9

    .line 46
    mul-double/2addr v7, v9

    .line 47
    iput-wide v7, v6, Lcom/horcrux/svg/Point;->y:D

    .line 48
    .line 49
    add-int/lit8 v5, v5, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_1
    invoke-virtual {p0}, Lcom/horcrux/svg/VirtualView;->invalidate()V

    .line 53
    .line 54
    .line 55
    return-void
.end method
