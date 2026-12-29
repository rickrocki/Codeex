.class final Lcom/dsh/mobile/MqttBridges$Entry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/MqttBridges;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Entry"
.end annotation


# instance fields
.field private final bridge:Lcom/dsh/mobile/Bridge;

.field private final handle:I


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/Bridge;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/MqttBridges$Entry;->bridge:Lcom/dsh/mobile/Bridge;

    .line 8
    .line 9
    iput p2, p0, Lcom/dsh/mobile/MqttBridges$Entry;->handle:I

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final getBridge()Lcom/dsh/mobile/Bridge;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MqttBridges$Entry;->bridge:Lcom/dsh/mobile/Bridge;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHandle()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/MqttBridges$Entry;->handle:I

    .line 2
    .line 3
    return p0
.end method

.method public final getReply()Ljava/lang/String;
    .locals 4

    .line 1
    iget v0, p0, Lcom/dsh/mobile/MqttBridges$Entry;->handle:I

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/MqttBridges$Entry;->bridge:Lcom/dsh/mobile/Bridge;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/dsh/mobile/Bridge;->getPort()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    const-string v1, ",\"port\":"

    .line 10
    .line 11
    const-string v2, "}"

    .line 12
    .line 13
    const-string v3, "{\"handle\":"

    .line 14
    .line 15
    invoke-static {v3, v1, v0, p0, v2}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method
