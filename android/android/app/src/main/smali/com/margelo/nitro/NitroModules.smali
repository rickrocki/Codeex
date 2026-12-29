.class public final Lcom/margelo/nitro/NitroModules;
.super Lcom/margelo/nitro/NitroModulesSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final Companion:Lcw1;

.field public static final NAME:Ljava/lang/String; = "NitroModules"

.field private static applicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# instance fields
.field private final context:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private final mHybridData:Lcom/facebook/jni/HybridData;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcw1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 7
    .line 8
    const-class v0, Lqg1;

    .line 9
    .line 10
    monitor-enter v0

    .line 11
    :try_start_0
    sget-boolean v1, Lqg1;->a:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    monitor-exit v0

    .line 16
    return-void

    .line 17
    :cond_0
    :try_start_1
    const-string v1, "NitroModules"

    .line 18
    .line 19
    const-string v2, "Loading NitroModules C++ library..."

    .line 20
    .line 21
    invoke-static {v1, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    const-string v1, "NitroModules"

    .line 25
    .line 26
    invoke-static {v1}, Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const-string v1, "NitroModules"

    .line 30
    .line 31
    const-string v2, "Successfully loaded NitroModules C++ library!"

    .line 32
    .line 33
    invoke-static {v1, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    const/4 v1, 0x1

    .line 37
    sput-boolean v1, Lqg1;->a:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    .line 39
    monitor-exit v0

    .line 40
    return-void

    .line 41
    :catchall_0
    move-exception v1

    .line 42
    :try_start_2
    const-string v2, "NitroModules"

    .line 43
    .line 44
    const-string v3, "Failed to load NitroModules C++ library! Is it properly installed and linked?"

    .line 45
    .line 46
    invoke-static {v2, v3, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 47
    .line 48
    .line 49
    throw v1

    .line 50
    :goto_0
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 51
    throw v1

    .line 52
    :catchall_1
    move-exception v1

    .line 53
    goto :goto_0
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/margelo/nitro/NitroModulesSpec;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/NitroModules;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/margelo/nitro/NitroModules;->initHybrid()Lcom/facebook/jni/HybridData;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iput-object v0, p0, Lcom/margelo/nitro/NitroModules;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 14
    .line 15
    sput-object p1, Lcom/margelo/nitro/NitroModules;->applicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 16
    .line 17
    return-void
.end method

.method public static final synthetic access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/NitroModules;->applicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$setApplicationContext$cp(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/margelo/nitro/NitroModules;->applicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-void
.end method

.method public static final getApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    return-object v0
.end method

.method private final native initHybrid()Lcom/facebook/jni/HybridData;
    .annotation build Ldalvik/annotation/optimization/FastNative;
    .end annotation
.end method

.method private final native install(JLcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;)V
.end method

.method public static final setApplicationContext(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {p0}, Lcom/margelo/nitro/NitroModules;->access$setApplicationContext$cp(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final getContext()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/NitroModules;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "NitroModules"

    .line 2
    .line 3
    return-object p0
.end method

.method public install()Ljava/lang/String;
    .locals 6
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
        isBlockingSynchronousMethod = true
    .end annotation

    .line 1
    :try_start_0
    iget-object v0, p0, Lcom/margelo/nitro/NitroModules;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getJavaScriptContextHolder()Lcom/facebook/react/bridge/JavaScriptContextHolder;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const-string p0, "ReactApplicationContext.javaScriptContextHolder is null!"

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    iget-object v1, p0, Lcom/margelo/nitro/NitroModules;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 13
    .line 14
    invoke-virtual {v1}, Lcom/facebook/react/bridge/ReactContext;->getJSCallInvokerHolder()Lcom/facebook/react/turbomodule/core/interfaces/CallInvokerHolder;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    instance-of v2, v1, Lcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    if-eqz v2, :cond_1

    .line 22
    .line 23
    check-cast v1, Lcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    move-object v1, v3

    .line 27
    :goto_0
    if-nez v1, :cond_2

    .line 28
    .line 29
    const-string p0, "ReactApplicationContext.jsCallInvokerHolder is null!"

    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_2
    invoke-virtual {v0}, Lcom/facebook/react/bridge/JavaScriptContextHolder;->get()J

    .line 33
    .line 34
    .line 35
    move-result-wide v4

    .line 36
    invoke-direct {p0, v4, v5, v1}, Lcom/margelo/nitro/NitroModules;->install(JLcom/facebook/react/turbomodule/core/CallInvokerHolderImpl;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    .line 38
    .line 39
    return-object v3

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    const-string v0, "NitroModules"

    .line 42
    .line 43
    const-string v1, "Failed to install Nitro!"

    .line 44
    .line 45
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 46
    .line 47
    .line 48
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
