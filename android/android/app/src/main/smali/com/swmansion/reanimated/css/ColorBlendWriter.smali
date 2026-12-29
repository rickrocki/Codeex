.class final Lcom/swmansion/reanimated/css/ColorBlendWriter;
.super Lcom/swmansion/reanimated/css/CSSPropertyWriter;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/css/ColorBlendWriter$Companion;
    }
.end annotation


# static fields
.field private static final CHANNEL_SHIFTS:[I

.field private static final Companion:Lcom/swmansion/reanimated/css/ColorBlendWriter$Companion;


# instance fields
.field private final access:Lcom/swmansion/reanimated/css/ColorAccess;

.field private fromColor:I

.field private final toColor:I


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/css/ColorBlendWriter$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/reanimated/css/ColorBlendWriter$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->Companion:Lcom/swmansion/reanimated/css/ColorBlendWriter$Companion;

    .line 8
    .line 9
    const/16 v0, 0x8

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    const/16 v2, 0x18

    .line 13
    .line 14
    const/16 v3, 0x10

    .line 15
    .line 16
    filled-new-array {v2, v3, v0, v1}, [I

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    sput-object v0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->CHANNEL_SHIFTS:[I

    .line 21
    .line 22
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;IILcom/swmansion/reanimated/css/ColorAccess;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/css/CSSPropertyWriter;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    iput p2, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->fromColor:I

    .line 11
    .line 12
    iput p3, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->toColor:I

    .line 13
    .line 14
    iput-object p4, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->access:Lcom/swmansion/reanimated/css/ColorAccess;

    .line 15
    .line 16
    return-void
.end method

.method public static final synthetic access$getCHANNEL_SHIFTS$cp()[I
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->CHANNEL_SHIFTS:[I

    .line 2
    .line 3
    return-object v0
.end method

.method private final blend(F)I
    .locals 9

    .line 1
    sget-object v0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->CHANNEL_SHIFTS:[I

    .line 2
    .line 3
    array-length v1, v0

    .line 4
    const/4 v2, 0x0

    .line 5
    move v3, v2

    .line 6
    move v4, v3

    .line 7
    :goto_0
    if-ge v3, v1, :cond_0

    .line 8
    .line 9
    aget v5, v0, v3

    .line 10
    .line 11
    iget v6, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->fromColor:I

    .line 12
    .line 13
    ushr-int/2addr v6, v5

    .line 14
    const/16 v7, 0xff

    .line 15
    .line 16
    and-int/2addr v6, v7

    .line 17
    iget v8, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->toColor:I

    .line 18
    .line 19
    ushr-int/2addr v8, v5

    .line 20
    and-int/2addr v8, v7

    .line 21
    sub-int/2addr v8, v6

    .line 22
    int-to-float v8, v8

    .line 23
    mul-float/2addr v8, p1

    .line 24
    invoke-static {v8}, Lhj3;->b(F)I

    .line 25
    .line 26
    .line 27
    move-result v8

    .line 28
    add-int/2addr v8, v6

    .line 29
    invoke-static {v8, v2, v7}, Lhw3;->c(III)I

    .line 30
    .line 31
    .line 32
    move-result v6

    .line 33
    shl-int/2addr v6, v5

    .line 34
    or-int/2addr v4, v6

    .line 35
    add-int/lit8 v3, v3, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    return v4
.end method


# virtual methods
.method public animatorEndpoints(DD)Li12;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Li12;"
        }
    .end annotation

    .line 1
    const-wide/16 p0, 0x0

    .line 2
    .line 3
    invoke-static {p0, p1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-wide/high16 p1, 0x3ff0000000000000L    # 1.0

    .line 8
    .line 9
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    new-instance p2, Li12;

    .line 14
    .line 15
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-object p2
.end method

.method public get(Landroid/view/View;)Ljava/lang/Float;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public bridge synthetic get(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 10
    check-cast p1, Landroid/view/View;

    invoke-virtual {p0, p1}, Lcom/swmansion/reanimated/css/ColorBlendWriter;->get(Landroid/view/View;)Ljava/lang/Float;

    move-result-object p0

    return-object p0
.end method

.method public matches(Landroid/view/View;F)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->access:Lcom/swmansion/reanimated/css/ColorAccess;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Lcom/swmansion/reanimated/css/ColorAccess;->read(Landroid/view/View;)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/css/ColorBlendWriter;->blend(F)I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    if-eqz p1, :cond_0

    .line 15
    .line 16
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-ne p1, p0, :cond_0

    .line 21
    .line 22
    const/4 p0, 0x1

    .line 23
    return p0

    .line 24
    :cond_0
    const/4 p0, 0x0

    .line 25
    return p0
.end method

.method public resumeFrom(Landroid/view/View;)F
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->access:Lcom/swmansion/reanimated/css/ColorAccess;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Lcom/swmansion/reanimated/css/ColorAccess;->read(Landroid/view/View;)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    if-eqz p1, :cond_0

    .line 11
    .line 12
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    iput p1, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->fromColor:I

    .line 17
    .line 18
    :cond_0
    const/4 p0, 0x0

    .line 19
    return p0
.end method

.method public setValue(Landroid/view/View;F)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/css/ColorBlendWriter;->access:Lcom/swmansion/reanimated/css/ColorAccess;

    .line 5
    .line 6
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/css/ColorBlendWriter;->blend(F)I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    invoke-interface {v0, p1, p0}, Lcom/swmansion/reanimated/css/ColorAccess;->write(Landroid/view/View;I)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public bridge synthetic setValue(Ljava/lang/Object;F)V
    .locals 0

    .line 14
    check-cast p1, Landroid/view/View;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/css/ColorBlendWriter;->setValue(Landroid/view/View;F)V

    return-void
.end method
