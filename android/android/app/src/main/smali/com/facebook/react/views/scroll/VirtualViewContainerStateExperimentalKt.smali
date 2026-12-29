.class public final Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final ENABLE_DEBUG_LOGS:Z


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/common/build/ReactBuildConfig;->INSTANCE:Lcom/facebook/react/common/build/ReactBuildConfig;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    sput-boolean v0, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->ENABLE_DEBUG_LOGS:Z

    .line 5
    .line 6
    return-void
.end method

.method public static final synthetic access$getENABLE_DEBUG_LOGS$p()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->ENABLE_DEBUG_LOGS:Z

    .line 2
    .line 3
    return v0
.end method

.method private static final debugLog(Ljava/lang/String;Lsy0;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->access$getENABLE_DEBUG_LOGS$p()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const-string v0, "VirtualViewContainerStateExperimental:"

    .line 8
    .line 9
    invoke-static {v0, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    check-cast p1, Ljava/lang/String;

    .line 18
    .line 19
    invoke-static {p0, p1}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public static synthetic debugLog$default(Ljava/lang/String;Lsy0;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x2

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    sget-object p1, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt$debugLog$1;->INSTANCE:Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt$debugLog$1;

    .line 6
    .line 7
    :cond_0
    invoke-static {}, Lcom/facebook/react/views/scroll/VirtualViewContainerStateExperimentalKt;->access$getENABLE_DEBUG_LOGS$p()Z

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    if-eqz p2, :cond_1

    .line 12
    .line 13
    const-string p2, "VirtualViewContainerStateExperimental:"

    .line 14
    .line 15
    invoke-static {p2, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    check-cast p1, Ljava/lang/String;

    .line 24
    .line 25
    invoke-static {p0, p1}, Lgq0;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    :cond_1
    return-void
.end method
