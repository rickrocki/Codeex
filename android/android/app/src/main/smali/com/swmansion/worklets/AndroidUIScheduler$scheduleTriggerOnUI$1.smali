.class public final Lcom/swmansion/worklets/AndroidUIScheduler$scheduleTriggerOnUI$1;
.super Lcom/facebook/react/bridge/GuardedRunnable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/worklets/AndroidUIScheduler;->scheduleTriggerOnUI()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/worklets/AndroidUIScheduler;


# direct methods
.method public constructor <init>(Lcom/swmansion/worklets/AndroidUIScheduler;Lcom/facebook/react/bridge/JSExceptionHandler;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/worklets/AndroidUIScheduler$scheduleTriggerOnUI$1;->this$0:Lcom/swmansion/worklets/AndroidUIScheduler;

    .line 2
    .line 3
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {p0, p2}, Lcom/facebook/react/bridge/GuardedRunnable;-><init>(Lcom/facebook/react/bridge/JSExceptionHandler;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public runGuarded()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/AndroidUIScheduler$scheduleTriggerOnUI$1;->this$0:Lcom/swmansion/worklets/AndroidUIScheduler;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/worklets/AndroidUIScheduler;->access$getMUIThreadRunnable$p(Lcom/swmansion/worklets/AndroidUIScheduler;)Ljava/lang/Runnable;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 8
    .line 9
    .line 10
    return-void
.end method
