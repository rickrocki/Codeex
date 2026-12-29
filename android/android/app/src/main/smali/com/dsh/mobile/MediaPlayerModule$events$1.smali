.class public final Lcom/dsh/mobile/MediaPlayerModule$events$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/MediaPlayerModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/MediaPlayerModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MediaPlayerModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;JJ)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/MediaPlayerModule$events$1;->onNeed$lambda$1(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;JJ)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerModule$events$1;->onClosed$lambda$0(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onClosed$lambda$0(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getReactApplicationContext(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 22
    .line 23
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    const-string v1, "path"

    .line 28
    .line 29
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    const-string p1, "dsh.media.closed"

    .line 33
    .line 34
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method private static final onNeed$lambda$1(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;JJ)V
    .locals 2

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getReactApplicationContext(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 22
    .line 23
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    const-string v1, "path"

    .line 28
    .line 29
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    const-string p1, "start"

    .line 33
    .line 34
    long-to-double p2, p2

    .line 35
    invoke-interface {v0, p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 36
    .line 37
    .line 38
    const-string p1, "end"

    .line 39
    .line 40
    long-to-double p2, p4

    .line 41
    invoke-interface {v0, p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 42
    .line 43
    .line 44
    const-string p1, "dsh.media.need"

    .line 45
    .line 46
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    return-void
.end method


# virtual methods
.method public onClosed()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getCurrentUri$p(Lcom/dsh/mobile/MediaPlayerModule;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    invoke-static {v1, v2}, Lcom/dsh/mobile/MediaPlayerModule;->access$setCurrentUri$p(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 16
    .line 17
    invoke-static {v1}, Lcom/dsh/mobile/MediaPlayerModule;->access$getMain$p(Lcom/dsh/mobile/MediaPlayerModule;)Landroid/os/Handler;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    iget-object v3, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 22
    .line 23
    new-instance v4, Lpl0;

    .line 24
    .line 25
    const/16 v5, 0x14

    .line 26
    .line 27
    invoke-direct {v4, v3, v0, v5}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, v4}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 31
    .line 32
    .line 33
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 34
    .line 35
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getPending$p(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/Promise;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    if-nez v0, :cond_1

    .line 40
    .line 41
    return-void

    .line 42
    :cond_1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 43
    .line 44
    invoke-static {p0, v2}, Lcom/dsh/mobile/MediaPlayerModule;->access$setPending$p(Lcom/dsh/mobile/MediaPlayerModule;Lcom/facebook/react/bridge/Promise;)V

    .line 45
    .line 46
    .line 47
    const-string p0, "media_open_failed"

    .line 48
    .line 49
    const-string v1, "the player page closed before it showed"

    .line 50
    .line 51
    invoke-interface {v0, p0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method public onNeed(Ljava/lang/String;JJ)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getMain$p(Lcom/dsh/mobile/MediaPlayerModule;)Landroid/os/Handler;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 11
    .line 12
    new-instance v1, Laq1;

    .line 13
    .line 14
    move-object v3, p1

    .line 15
    move-wide v4, p2

    .line 16
    move-wide v6, p4

    .line 17
    invoke-direct/range {v1 .. v7}, Laq1;-><init>(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;JJ)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public onOpenFailed(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getPending$p(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/Promise;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-static {p0, v1}, Lcom/dsh/mobile/MediaPlayerModule;->access$setPending$p(Lcom/dsh/mobile/MediaPlayerModule;Lcom/facebook/react/bridge/Promise;)V

    .line 17
    .line 18
    .line 19
    const-string p0, "the player page could not open"

    .line 20
    .line 21
    invoke-interface {v0, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public onOpened()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/MediaPlayerModule;->access$getPending$p(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerModule$events$1;->this$0:Lcom/dsh/mobile/MediaPlayerModule;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    invoke-static {p0, v1}, Lcom/dsh/mobile/MediaPlayerModule;->access$setPending$p(Lcom/dsh/mobile/MediaPlayerModule;Lcom/facebook/react/bridge/Promise;)V

    .line 14
    .line 15
    .line 16
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method
