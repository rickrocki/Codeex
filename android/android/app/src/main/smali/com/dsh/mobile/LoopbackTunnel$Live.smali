.class final Lcom/dsh/mobile/LoopbackTunnel$Live;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/LoopbackTunnel;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Live"
.end annotation


# instance fields
.field private final listenPort:I

.field private final servers:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/net/ServerSocket;",
            ">;"
        }
    .end annotation
.end field

.field private final target:Lcom/dsh/mobile/LoopbackTunnel$Target;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/LoopbackTunnel$Target;ILjava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/dsh/mobile/LoopbackTunnel$Target;",
            "I",
            "Ljava/util/List<",
            "Ljava/net/ServerSocket;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Live;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 11
    .line 12
    iput p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Live;->listenPort:I

    .line 13
    .line 14
    iput-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Live;->servers:Ljava/util/List;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final getListenPort()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Live;->listenPort:I

    .line 2
    .line 3
    return p0
.end method

.method public final getServers()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/net/ServerSocket;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Live;->servers:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTarget()Lcom/dsh/mobile/LoopbackTunnel$Target;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Live;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 2
    .line 3
    return-object p0
.end method
