.class public final Lcom/margelo/nitro/camera/c;
.super Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final Y:[Ljava/lang/Integer;


# instance fields
.field public final W:Lu52;

.field public final X:Lcb1;


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    const/4 v1, 0x1

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/4 v2, 0x4

    .line 12
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    const/4 v3, 0x3

    .line 17
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    const/4 v4, 0x5

    .line 22
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object v4

    .line 26
    filled-new-array {v0, v1, v2, v3, v4}, [Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    sput-object v0, Lcom/margelo/nitro/camera/c;->Y:[Ljava/lang/Integer;

    .line 31
    .line 32
    return-void
.end method

.method public constructor <init>(Lu52;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 8
    .line 9
    new-instance p1, Lcb1;

    .line 10
    .line 11
    const-string v0, "com.margelo.camera.device-factory"

    .line 12
    .line 13
    invoke-direct {p1, v0}, Lcb1;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/margelo/nitro/camera/c;->X:Lcb1;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final addOnCameraDevicesChangedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Ltl0;

    .line 5
    .line 6
    const/16 v1, 0xb

    .line 7
    .line 8
    invoke-direct {v0, p1, p0, v1}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    iget-object p1, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lcom/margelo/nitro/camera/c;->X:Lcb1;

    .line 17
    .line 18
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    iget-object p1, p1, Lu52;->W:Lcl1;

    .line 22
    .line 23
    iget-object p1, p1, Lcl1;->Z:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p1, Lsw;

    .line 26
    .line 27
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    iget-object p1, p1, Lsw;->n:Lqu;

    .line 31
    .line 32
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    new-instance v2, Lou;

    .line 36
    .line 37
    invoke-direct {v2, v0, v1}, Lou;-><init>(Liu;Ljava/util/concurrent/Executor;)V

    .line 38
    .line 39
    .line 40
    iget-object v3, p1, Lqu;->n:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 41
    .line 42
    invoke-virtual {v3, v2}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    new-instance v2, Lv5;

    .line 46
    .line 47
    const/4 v3, 0x7

    .line 48
    invoke-direct {v2, p1, v0, v3}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v1, v2}, Lcb1;->execute(Ljava/lang/Runnable;)V

    .line 52
    .line 53
    .line 54
    new-instance p1, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 55
    .line 56
    new-instance v1, Lr2;

    .line 57
    .line 58
    const/16 v2, 0x8

    .line 59
    .line 60
    invoke-direct {v1, p0, v0, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 61
    .line 62
    .line 63
    invoke-direct {p1, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 64
    .line 65
    .line 66
    return-object p1
.end method

.method public final getCameraDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 5

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 2
    .line 3
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcl1;->a()Ljava/util/ArrayList;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    new-array v1, v0, [Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    :goto_0
    if-ge v2, v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    check-cast v3, Lzs;

    .line 23
    .line 24
    new-instance v4, Lw51;

    .line 25
    .line 26
    invoke-direct {v4, v3}, Lw51;-><init>(Lzs;)V

    .line 27
    .line 28
    .line 29
    aput-object v4, v1, v2

    .line 30
    .line 31
    add-int/lit8 v2, v2, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    return-object v1
.end method

.method public final getCameraForId(Ljava/lang/String;)Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 5
    .line 6
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 7
    .line 8
    invoke-virtual {p0}, Lcl1;->a()Ljava/util/ArrayList;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v1, 0x0

    .line 17
    :cond_0
    const/4 v2, 0x0

    .line 18
    if-ge v1, v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    add-int/lit8 v1, v1, 0x1

    .line 25
    .line 26
    move-object v4, v3

    .line 27
    check-cast v4, Lzs;

    .line 28
    .line 29
    invoke-static {v4}, Lyj2;->b(Lzs;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    invoke-static {v4, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    if-eqz v4, :cond_0

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_1
    move-object v3, v2

    .line 41
    :goto_0
    check-cast v3, Lzs;

    .line 42
    .line 43
    if-nez v3, :cond_2

    .line 44
    .line 45
    return-object v2

    .line 46
    :cond_2
    new-instance p0, Lw51;

    .line 47
    .line 48
    invoke-direct {p0, v3}, Lw51;-><init>(Lzs;)V

    .line 49
    .line 50
    .line 51
    return-object p0
.end method

.method public final getDefaultCamera(Lcom/margelo/nitro/camera/TargetCameraPosition;)Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    iget-object p0, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 5
    .line 6
    invoke-static {p0, p1}, Lvv3;->a(Lu52;Lcom/margelo/nitro/camera/TargetCameraPosition;)Lu3;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    new-instance v0, Lw51;

    .line 11
    .line 12
    invoke-direct {v0, p0}, Lw51;-><init>(Lzs;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    .line 14
    .line 15
    return-object v0

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    invoke-virtual {p1}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    new-instance v0, Ljava/lang/StringBuilder;

    .line 22
    .line 23
    const-string v1, "No default "

    .line 24
    .line 25
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string p1, " Camera found!"

    .line 32
    .line 33
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    const-string v0, "HybridCameraDeviceFactorySpec"

    .line 41
    .line 42
    invoke-static {v0, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    return-object p0
.end method

.method public final getSupportedExtensions(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lm51;

    .line 7
    .line 8
    const/4 v2, 0x2

    .line 9
    const/4 v3, 0x0

    .line 10
    invoke-direct {v1, p1, p0, v3, v2}, Lm51;-><init>(Ljava/lang/Object;Lcom/margelo/nitro/core/HybridObject;Lq60;B)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final getSupportedMultiCamDeviceCombinations()[[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 10

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 2
    .line 3
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcl1;->d()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    new-array v1, v0, [[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    move v3, v2

    .line 19
    :goto_0
    if-ge v3, v0, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    check-cast v4, Ljava/util/List;

    .line 26
    .line 27
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 28
    .line 29
    .line 30
    move-result v5

    .line 31
    new-array v6, v5, [Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 32
    .line 33
    move v7, v2

    .line 34
    :goto_1
    if-ge v7, v5, :cond_0

    .line 35
    .line 36
    invoke-interface {v4, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v8

    .line 40
    check-cast v8, Lzs;

    .line 41
    .line 42
    new-instance v9, Lw51;

    .line 43
    .line 44
    invoke-direct {v9, v8}, Lw51;-><init>(Lzs;)V

    .line 45
    .line 46
    .line 47
    aput-object v9, v6, v7

    .line 48
    .line 49
    add-int/lit8 v7, v7, 0x1

    .line 50
    .line 51
    goto :goto_1

    .line 52
    :cond_0
    aput-object v6, v1, v3

    .line 53
    .line 54
    add-int/lit8 v3, v3, 0x1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_1
    return-object v1
.end method

.method public final getUserPreferredCamera()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 4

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
    const/4 v1, 0x0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    const-string v2, "com.margelo.camera"

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    invoke-virtual {v0, v2, v3}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    const-string v2, "preferred_camera_id"

    .line 24
    .line 25
    invoke-interface {v0, v2, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    if-nez v0, :cond_0

    .line 30
    .line 31
    return-object v1

    .line 32
    :cond_0
    invoke-virtual {p0, v0}, Lcom/margelo/nitro/camera/c;->getCameraForId(Ljava/lang/String;)Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    return-object p0

    .line 37
    :cond_1
    const-string p0, "No ApplicationContext set!"

    .line 38
    .line 39
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    return-object v1
.end method

.method public final setUserPreferredCamera(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)V
    .locals 2

    .line 1
    sget-object p0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    if-eqz p0, :cond_1

    .line 11
    .line 12
    const-string v0, "com.margelo.camera"

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    const-string v0, "preferred_camera_id"

    .line 27
    .line 28
    if-eqz p1, :cond_0

    .line 29
    .line 30
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;->getId()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-interface {p0, v0, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    invoke-interface {p0, v0}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 39
    .line 40
    .line 41
    :goto_0
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_1
    const-string p0, "No ApplicationContext set!"

    .line 46
    .line 47
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-void
.end method
