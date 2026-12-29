.class final Lcom/dsh/mobile/P2PTunnels$Entry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/P2PTunnels;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Entry"
.end annotation


# instance fields
.field private final candidates:Ljava/lang/String;

.field private final handle:J

.field private final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(JLjava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-wide p1, p0, Lcom/dsh/mobile/P2PTunnels$Entry;->handle:J

    .line 11
    .line 12
    iput-object p3, p0, Lcom/dsh/mobile/P2PTunnels$Entry;->url:Ljava/lang/String;

    .line 13
    .line 14
    iput-object p4, p0, Lcom/dsh/mobile/P2PTunnels$Entry;->candidates:Ljava/lang/String;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final getCandidates()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/P2PTunnels$Entry;->candidates:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHandle()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/P2PTunnels$Entry;->handle:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/P2PTunnels$Entry;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
