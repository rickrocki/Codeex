.class public final Lcom/dsh/mobile/SystemBackModule$lifecycle$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/app/Application$ActivityLifecycleCallbacks;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/SystemBackModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/SystemBackModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/SystemBackModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onActivityCreated(Landroid/app/Activity;Landroid/os/Bundle;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onActivityDestroyed(Landroid/app/Activity;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/dsh/mobile/SystemBackModule;->access$getAttached$p(Lcom/dsh/mobile/SystemBackModule;)Lh40;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-eq p1, v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-object p1, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 14
    .line 15
    invoke-static {p1}, Lcom/dsh/mobile/SystemBackModule;->access$getCallback$p(Lcom/dsh/mobile/SystemBackModule;)Luy1;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    if-eqz p1, :cond_1

    .line 20
    .line 21
    invoke-virtual {p1}, Luy1;->remove()V

    .line 22
    .line 23
    .line 24
    :cond_1
    iget-object p1, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 25
    .line 26
    const/4 v0, 0x0

    .line 27
    invoke-static {p1, v0}, Lcom/dsh/mobile/SystemBackModule;->access$setAttached$p(Lcom/dsh/mobile/SystemBackModule;Lh40;)V

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 31
    .line 32
    const/4 p1, 0x0

    .line 33
    invoke-static {p0, p1}, Lcom/dsh/mobile/SystemBackModule;->access$setGestureActive$p(Lcom/dsh/mobile/SystemBackModule;Z)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public onActivityPaused(Landroid/app/Activity;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onActivityResumed(Landroid/app/Activity;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lcom/dsh/mobile/SystemBackModule;->access$bridged(Lcom/dsh/mobile/SystemBackModule;Landroid/app/Activity;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    instance-of v0, p1, Lh40;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;->this$0:Lcom/dsh/mobile/SystemBackModule;

    .line 17
    .line 18
    check-cast p1, Lh40;

    .line 19
    .line 20
    invoke-static {p0, p1}, Lcom/dsh/mobile/SystemBackModule;->access$attachTo(Lcom/dsh/mobile/SystemBackModule;Lh40;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public onActivitySaveInstanceState(Landroid/app/Activity;Landroid/os/Bundle;)V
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
    return-void
.end method

.method public onActivityStarted(Landroid/app/Activity;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onActivityStopped(Landroid/app/Activity;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method
