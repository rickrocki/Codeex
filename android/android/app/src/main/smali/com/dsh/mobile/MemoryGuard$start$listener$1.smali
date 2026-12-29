.class public final Lcom/dsh/mobile/MemoryGuard$start$listener$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/content/ComponentCallbacks2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MemoryGuard;->start()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/MemoryGuard;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MemoryGuard;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard$start$listener$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onLowMemory()V
    .locals 0

    .line 1
    return-void
.end method

.method public onTrimMemory(I)V
    .locals 10

    .line 1
    const/16 v0, 0xf

    .line 2
    .line 3
    if-eq p1, v0, :cond_0

    .line 4
    .line 5
    const/16 v0, 0x50

    .line 6
    .line 7
    if-ne p1, v0, :cond_1

    .line 8
    .line 9
    :cond_0
    iget-object p1, p0, Lcom/dsh/mobile/MemoryGuard$start$listener$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 10
    .line 11
    invoke-static {p1}, Lcom/dsh/mobile/MemoryGuard;->access$getRunning$p(Lcom/dsh/mobile/MemoryGuard;)Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    iget-object p1, p0, Lcom/dsh/mobile/MemoryGuard$start$listener$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 18
    .line 19
    invoke-static {p1}, Lcom/dsh/mobile/MemoryGuard;->access$rssKb(Lcom/dsh/mobile/MemoryGuard;)J

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    iget-object p1, p0, Lcom/dsh/mobile/MemoryGuard$start$listener$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 24
    .line 25
    invoke-static {p1}, Lcom/dsh/mobile/MemoryGuard;->access$baselineKb(Lcom/dsh/mobile/MemoryGuard;)J

    .line 26
    .line 27
    .line 28
    move-result-wide v2

    .line 29
    const-wide/16 v4, 0x0

    .line 30
    .line 31
    cmp-long p1, v0, v4

    .line 32
    .line 33
    if-lez p1, :cond_1

    .line 34
    .line 35
    cmp-long p1, v2, v4

    .line 36
    .line 37
    if-lez p1, :cond_1

    .line 38
    .line 39
    long-to-double v4, v0

    .line 40
    long-to-double v6, v2

    .line 41
    const-wide/high16 v8, 0x3ff8000000000000L    # 1.5

    .line 42
    .line 43
    mul-double/2addr v6, v8

    .line 44
    cmpl-double p1, v4, v6

    .line 45
    .line 46
    if-ltz p1, :cond_1

    .line 47
    .line 48
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard$start$listener$1;->this$0:Lcom/dsh/mobile/MemoryGuard;

    .line 49
    .line 50
    invoke-static {p0, v0, v1, v2, v3}, Lcom/dsh/mobile/MemoryGuard;->access$trip(Lcom/dsh/mobile/MemoryGuard;JJ)V

    .line 51
    .line 52
    .line 53
    :cond_1
    return-void
.end method
