.class final Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Entry"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "<I:",
        "Ljava/lang/Object;",
        "O:",
        "Ljava/lang/Object;",
        ">",
        "Ljava/lang/Object;"
    }
.end annotation


# instance fields
.field private final callback:Landroidx/activity/result/ActivityResultCallback;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroidx/activity/result/ActivityResultCallback;"
        }
    .end annotation
.end field

.field private final contract:Landroidx/activity/result/contract/ActivityResultContract;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroidx/activity/result/contract/ActivityResultContract;"
        }
    .end annotation
.end field

.field private final key:Ljava/lang/String;

.field private final launcher:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/activityresult/DeferredActivityResultLauncher<",
            "TI;>;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Landroidx/activity/result/ActivityResultCallback;",
            "Lcom/facebook/react/activityresult/DeferredActivityResultLauncher<",
            "TI;>;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->key:Ljava/lang/String;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->contract:Landroidx/activity/result/contract/ActivityResultContract;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->callback:Landroidx/activity/result/ActivityResultCallback;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->launcher:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final bindTo(Landroidx/activity/result/ActivityResultRegistry;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->launcher:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->isBoundTo(Landroidx/activity/result/ActivityResultRegistry;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->launcher:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->unbind()V

    .line 16
    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->launcher:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 19
    .line 20
    iget-object v1, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->key:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v2, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->contract:Landroidx/activity/result/contract/ActivityResultContract;

    .line 23
    .line 24
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->callback:Landroidx/activity/result/ActivityResultCallback;

    .line 25
    .line 26
    invoke-virtual {p1, v1, v2, p0}, Landroidx/activity/result/ActivityResultRegistry;->d(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;)Lr3;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {v0, p1, p0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->bind(Landroidx/activity/result/ActivityResultRegistry;Landroidx/activity/result/ActivityResultLauncher;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final getKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->key:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLauncher()Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/facebook/react/activityresult/DeferredActivityResultLauncher<",
            "TI;>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->launcher:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 2
    .line 3
    return-object p0
.end method
