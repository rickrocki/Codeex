.class public final Lcom/dsh/mobile/NetProbeModule$client$1;
.super Lwn0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/NetProbeModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/NetProbeModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/NetProbeModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/NetProbeModule$client$1;->this$0:Lcom/dsh/mobile/NetProbeModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public requestHeadersEnd(Lvm;Lgd2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule$client$1;->this$0:Lcom/dsh/mobile/NetProbeModule;

    .line 8
    .line 9
    invoke-static {p0}, Lcom/dsh/mobile/NetProbeModule;->access$getStamp$p(Lcom/dsh/mobile/NetProbeModule;)Ljava/lang/ThreadLocal;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p0, Lcom/dsh/mobile/ProbeStamp;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 22
    .line 23
    .line 24
    move-result-wide p1

    .line 25
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/ProbeStamp;->setSentAt(J)V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-void
.end method

.method public responseHeadersStart(Lvm;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule$client$1;->this$0:Lcom/dsh/mobile/NetProbeModule;

    .line 5
    .line 6
    invoke-static {p0}, Lcom/dsh/mobile/NetProbeModule;->access$getStamp$p(Lcom/dsh/mobile/NetProbeModule;)Ljava/lang/ThreadLocal;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lcom/dsh/mobile/ProbeStamp;

    .line 15
    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 19
    .line 20
    .line 21
    move-result-wide v0

    .line 22
    invoke-virtual {p0, v0, v1}, Lcom/dsh/mobile/ProbeStamp;->setFirstByteAt(J)V

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void
.end method
