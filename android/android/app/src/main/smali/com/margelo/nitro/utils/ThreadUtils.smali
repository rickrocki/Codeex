.class public final Lcom/margelo/nitro/utils/ThreadUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/utils/ThreadUtils$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/utils/ThreadUtils$Companion;

.field private static final handler:Landroid/os/Handler;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/margelo/nitro/utils/ThreadUtils$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->Companion:Lcom/margelo/nitro/utils/ThreadUtils$Companion;

    .line 7
    .line 8
    new-instance v0, Landroid/os/Handler;

    .line 9
    .line 10
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 15
    .line 16
    .line 17
    sput-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->handler:Landroid/os/Handler;

    .line 18
    .line 19
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getHandler$cp()Landroid/os/Handler;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final getCurrentThreadName()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->Companion:Lcom/margelo/nitro/utils/ThreadUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/margelo/nitro/utils/ThreadUtils$Companion;->getCurrentThreadName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    return-object v0
.end method

.method public static final isOnUIThread()Z
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->Companion:Lcom/margelo/nitro/utils/ThreadUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/margelo/nitro/utils/ThreadUtils$Companion;->isOnUIThread()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    return v0
.end method

.method public static final runOnUIThread(Ljava/lang/Runnable;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->Companion:Lcom/margelo/nitro/utils/ThreadUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/margelo/nitro/utils/ThreadUtils$Companion;->runOnUIThread(Ljava/lang/Runnable;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static final setCurrentThreadName(Ljava/lang/String;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/utils/ThreadUtils;->Companion:Lcom/margelo/nitro/utils/ThreadUtils$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/margelo/nitro/utils/ThreadUtils$Companion;->setCurrentThreadName(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
