.class public final Lcom/facebook/react/views/view/ColorUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/views/view/ColorUtil;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/view/ColorUtil;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/view/ColorUtil;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/view/ColorUtil;->INSTANCE:Lcom/facebook/react/views/view/ColorUtil;

    .line 7
    .line 8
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

.method private final clamp255(D)I
    .locals 0

    .line 1
    const/16 p0, 0xff

    .line 2
    .line 3
    invoke-static {p1, p2}, Lhj3;->a(D)I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    invoke-static {p0, p1}, Ljava/lang/Math;->min(II)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const/4 p1, 0x0

    .line 12
    invoke-static {p1, p0}, Ljava/lang/Math;->max(II)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public static final normalize(DDDD)I
    .locals 3

    .line 1
    sget-object v0, Lcom/facebook/react/views/view/ColorUtil;->INSTANCE:Lcom/facebook/react/views/view/ColorUtil;

    .line 2
    .line 3
    const-wide v1, 0x406fe00000000000L    # 255.0

    .line 4
    .line 5
    .line 6
    .line 7
    .line 8
    mul-double/2addr p6, v1

    .line 9
    invoke-direct {v0, p6, p7}, Lcom/facebook/react/views/view/ColorUtil;->clamp255(D)I

    .line 10
    .line 11
    .line 12
    move-result p6

    .line 13
    shl-int/lit8 p6, p6, 0x18

    .line 14
    .line 15
    invoke-direct {v0, p0, p1}, Lcom/facebook/react/views/view/ColorUtil;->clamp255(D)I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    shl-int/lit8 p0, p0, 0x10

    .line 20
    .line 21
    or-int/2addr p6, p0

    .line 22
    invoke-direct {v0, p2, p3}, Lcom/facebook/react/views/view/ColorUtil;->clamp255(D)I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    shl-int/lit8 p0, p0, 0x8

    .line 27
    .line 28
    or-int/2addr p6, p0

    .line 29
    invoke-direct {v0, p4, p5}, Lcom/facebook/react/views/view/ColorUtil;->clamp255(D)I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    or-int/2addr p6, p0

    .line 34
    return p6
.end method
