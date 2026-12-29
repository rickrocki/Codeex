.class public final Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;


# instance fields
.field private final color:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 5
    .line 6
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;IILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->copy(I)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(I)Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;-><init>(I)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 12
    .line 13
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 14
    .line 15
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 16
    .line 17
    if-eq p0, p1, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    return v0
.end method

.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 2
    .line 3
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->color:I

    .line 2
    .line 3
    const-string v0, "StrikethroughStyle(color="

    .line 4
    .line 5
    const-string v1, ")"

    .line 6
    .line 7
    invoke-static {v0, p0, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
