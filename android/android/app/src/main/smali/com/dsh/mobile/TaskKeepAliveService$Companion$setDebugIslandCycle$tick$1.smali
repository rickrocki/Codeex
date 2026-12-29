.class public final Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/TaskKeepAliveService$Companion;->setDebugIslandCycle(Z)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $service:Lcom/dsh/mobile/TaskKeepAliveService;

.field final synthetic $words:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/util/List;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;",
            "Lcom/dsh/mobile/TaskKeepAliveService;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$words:Ljava/util/List;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$service:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 1
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getDebugIslandCycle$cp()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getDebugIslandIndex$cp()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    add-int/lit8 v0, v0, 0x1

    .line 13
    .line 14
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$words:Ljava/util/List;

    .line 15
    .line 16
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    rem-int/2addr v0, v1

    .line 21
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setDebugIslandIndex$cp(I)V

    .line 22
    .line 23
    .line 24
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 25
    .line 26
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$service:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 27
    .line 28
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l10n$com_dsh_mobile_app_directRelease(Landroid/content/Context;)Landroid/content/Context;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$words:Ljava/util/List;

    .line 33
    .line 34
    invoke-static {}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getDebugIslandIndex$cp()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    invoke-interface {v1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    check-cast v1, Ljava/lang/Number;

    .line 43
    .line 44
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    invoke-virtual {v0, v1}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$setLiveIslandWord$cp(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$service:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 59
    .line 60
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 61
    .line 62
    .line 63
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$Companion$setDebugIslandCycle$tick$1;->$service:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 64
    .line 65
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getHandler$p(Lcom/dsh/mobile/TaskKeepAliveService;)Landroid/os/Handler;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    const-wide/16 v1, 0x7d0

    .line 70
    .line 71
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 72
    .line 73
    .line 74
    return-void
.end method
