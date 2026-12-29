.class public final Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;

.field private static final NONE:Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;


# instance fields
.field private final inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private final text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition$Companion;

    .line 8
    .line 9
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 10
    .line 11
    const/4 v2, 0x3

    .line 12
    invoke-direct {v0, v1, v1, v2, v1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;-><init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->NONE:Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 16
    .line 17
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 19
    const/4 v0, 0x0

    const/4 v1, 0x3

    invoke-direct {p0, v0, v0, v1, v0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;-><init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 0

    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 18
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p4, :cond_0

    .line 5
    .line 6
    move-object p1, v0

    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    move-object p2, v0

    .line 12
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;-><init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public static final synthetic access$getNONE$cp()Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->NONE:Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->copy(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;-><init>(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 25
    .line 26
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 27
    .line 28
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    if-nez p0, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    return v0
.end method

.method public final getInlineCode()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getText()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    move v0, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    :goto_0
    mul-int/lit8 v0, v0, 0x1f

    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 15
    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->hashCode()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    :cond_1
    add-int/2addr v0, v1

    .line 23
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->text:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->inlineCode:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "LinkRecognition(text="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", inlineCode="

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ")"

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
