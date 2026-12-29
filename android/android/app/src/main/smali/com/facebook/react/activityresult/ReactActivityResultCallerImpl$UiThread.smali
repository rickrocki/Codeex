.class public final Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "UiThread"
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

.field private static final uiHandler$delegate:Lkotlin/Lazy;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 7
    .line 8
    new-instance v0, Lji1;

    .line 9
    .line 10
    const/16 v1, 0x8

    .line 11
    .line 12
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Lxt2;

    .line 16
    .line 17
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    sput-object v1, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->uiHandler$delegate:Lkotlin/Lazy;

    .line 21
    .line 22
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a()Landroid/os/Handler;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->uiHandler_delegate$lambda$0()Landroid/os/Handler;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic b(Lsy0;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->onUiThread$lambda$0(Lsy0;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final getUiHandler()Landroid/os/Handler;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->uiHandler$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Landroid/os/Handler;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final onUiThread$lambda$0(Lsy0;)V
    .locals 0

    .line 1
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final uiHandler_delegate$lambda$0()Landroid/os/Handler;
    .locals 2

    .line 1
    new-instance v0, Landroid/os/Handler;

    .line 2
    .line 3
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method


# virtual methods
.method public final onUiThread(Lsy0;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    if-ne v0, v1, :cond_0

    .line 17
    .line 18
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->getUiHandler()Landroid/os/Handler;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    new-instance v0, Lh81;

    .line 27
    .line 28
    const/4 v1, 0x1

    .line 29
    invoke-direct {v0, p1, v1}, Lh81;-><init>(Lsy0;B)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 33
    .line 34
    .line 35
    return-void
.end method
