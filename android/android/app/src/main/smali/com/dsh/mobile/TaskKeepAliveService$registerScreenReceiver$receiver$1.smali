.class public final Lcom/dsh/mobile/TaskKeepAliveService$registerScreenReceiver$receiver$1;
.super Landroid/content/BroadcastReceiver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/TaskKeepAliveService;->registerScreenReceiver()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/TaskKeepAliveService;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerScreenReceiver$receiver$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 1

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 p1, 0x0

    .line 9
    :goto_0
    if-eqz p1, :cond_2

    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    const v0, -0x7ed8ea7f

    .line 16
    .line 17
    .line 18
    if-eq p2, v0, :cond_1

    .line 19
    .line 20
    const v0, 0x311a1d6c

    .line 21
    .line 22
    .line 23
    if-ne p2, v0, :cond_2

    .line 24
    .line 25
    const-string p2, "android.intent.action.USER_PRESENT"

    .line 26
    .line 27
    invoke-virtual {p1, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_2

    .line 32
    .line 33
    goto :goto_1

    .line 34
    :cond_1
    const-string p2, "android.intent.action.SCREEN_OFF"

    .line 35
    .line 36
    invoke-virtual {p1, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    if-eqz p1, :cond_2

    .line 41
    .line 42
    :goto_1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerScreenReceiver$receiver$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 43
    .line 44
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$refreshForegroundNotification(Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 45
    .line 46
    .line 47
    :cond_2
    return-void
.end method
