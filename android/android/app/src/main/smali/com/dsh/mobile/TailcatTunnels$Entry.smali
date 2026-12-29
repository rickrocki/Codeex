.class final Lcom/dsh/mobile/TailcatTunnels$Entry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TailcatTunnels;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Entry"
.end annotation


# instance fields
.field private final handle:J

.field private final port:I


# direct methods
.method public constructor <init>(JI)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/dsh/mobile/TailcatTunnels$Entry;->handle:J

    .line 5
    .line 6
    iput p3, p0, Lcom/dsh/mobile/TailcatTunnels$Entry;->port:I

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getBaseUrl()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TailcatTunnels$Entry;->port:I

    .line 2
    .line 3
    const-string v0, "http://127.0.0.1:"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final getHandle()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TailcatTunnels$Entry;->handle:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getPort()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TailcatTunnels$Entry;->port:I

    .line 2
    .line 3
    return p0
.end method
