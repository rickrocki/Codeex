.class final Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final withAlpha(IF)I
    .locals 0

    .line 1
    const/high16 p0, 0x437f0000    # 255.0f

    .line 2
    .line 3
    mul-float/2addr p2, p0

    .line 4
    float-to-int p0, p2

    .line 5
    sget p2, Lc30;->a:I

    .line 6
    .line 7
    if-ltz p0, :cond_0

    .line 8
    .line 9
    const/16 p2, 0xff

    .line 10
    .line 11
    if-gt p0, p2, :cond_0

    .line 12
    .line 13
    const p2, 0xffffff

    .line 14
    .line 15
    .line 16
    and-int/2addr p1, p2

    .line 17
    shl-int/lit8 p0, p0, 0x18

    .line 18
    .line 19
    or-int/2addr p1, p0

    .line 20
    return p1

    .line 21
    :cond_0
    const-string p0, "alpha must be between 0 and 255."

    .line 22
    .line 23
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return p0
.end method
