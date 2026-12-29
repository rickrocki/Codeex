.class public final Lcom/dsh/mobile/LoopbackTunnel$Target;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/LoopbackTunnel;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Target"
.end annotation


# instance fields
.field private final cacheAssets:Z

.field private final host:Ljava/lang/String;

.field private final https:Z

.field private final port:I

.field private volatile preferredEgress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

.field private volatile preferredUrl:I

.field private final urls:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(ILjava/util/List;Ljava/lang/String;ZZ)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "ZZ)V"
        }
    .end annotation

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 31
    iput p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->port:I

    .line 32
    iput-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->urls:Ljava/util/List;

    .line 33
    iput-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->host:Ljava/lang/String;

    .line 34
    iput-boolean p4, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->https:Z

    .line 35
    iput-boolean p5, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->cacheAssets:Z

    return-void
.end method

.method public synthetic constructor <init>(ILjava/util/List;Ljava/lang/String;ZZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 6

    .line 1
    and-int/lit8 p7, p6, 0x4

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    move-object v3, p3

    .line 7
    and-int/lit8 p3, p6, 0x8

    .line 8
    .line 9
    const/4 p7, 0x0

    .line 10
    if-eqz p3, :cond_1

    .line 11
    .line 12
    move v4, p7

    .line 13
    goto :goto_0

    .line 14
    :cond_1
    move v4, p4

    .line 15
    :goto_0
    and-int/lit8 p6, p6, 0x10

    .line 16
    .line 17
    if-eqz p6, :cond_2

    .line 18
    .line 19
    move v5, p7

    .line 20
    :goto_1
    move-object v0, p0

    .line 21
    move v1, p1

    .line 22
    move-object v2, p2

    .line 23
    goto :goto_2

    .line 24
    :cond_2
    move v5, p5

    .line 25
    goto :goto_1

    .line 26
    :goto_2
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/LoopbackTunnel$Target;-><init>(ILjava/util/List;Ljava/lang/String;ZZ)V

    .line 27
    .line 28
    .line 29
    return-void
.end method


# virtual methods
.method public final getCacheAssets()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->cacheAssets:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCanDirect()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->https:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->host:Ljava/lang/String;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel;->Companion:Lcom/dsh/mobile/LoopbackTunnel$Companion;

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/LoopbackTunnel$Companion;->isLoopbackHost(Ljava/lang/String;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-nez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0
.end method

.method public final getHost()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->host:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHttps()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->https:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPort()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->port:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPreferredEgress()Lcom/dsh/mobile/LoopbackTunnel$Egress;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->preferredEgress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreferredUrl()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->preferredUrl:I

    .line 2
    .line 3
    return p0
.end method

.method public final getUrls()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->urls:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setPreferredEgress(Lcom/dsh/mobile/LoopbackTunnel$Egress;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->preferredEgress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 2
    .line 3
    return-void
.end method

.method public final setPreferredUrl(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Target;->preferredUrl:I

    .line 2
    .line 3
    return-void
.end method
