.class public final Lcom/swmansion/enriched/markdown/styles/HighlightStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;


# instance fields
.field private final backgroundColor:I

.field private final color:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/HighlightStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/HighlightStyle;IIILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->copy(II)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(II)Lcom/swmansion/enriched/markdown/styles/HighlightStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;-><init>(II)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 21
    .line 22
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 23
    .line 24
    if-eq p0, p1, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    return v0
.end method

.method public final getBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 10
    .line 11
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    add-int/2addr p0, v0

    .line 16
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->color:I

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->backgroundColor:I

    .line 4
    .line 5
    const-string v1, ", backgroundColor="

    .line 6
    .line 7
    const-string v2, ")"

    .line 8
    .line 9
    const-string v3, "HighlightStyle(color="

    .line 10
    .line 11
    invoke-static {v3, v1, v0, p0, v2}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
