.class public final Lqk1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp70;


# instance fields
.field public final W:Lg70;

.field public final X:La93;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lhg0;->a:Lec0;

    .line 5
    .line 6
    sget-object v0, Lac0;->Y:Lac0;

    .line 7
    .line 8
    new-instance v1, Ll70;

    .line 9
    .line 10
    const-string v2, "AsyncStorageScope"

    .line 11
    .line 12
    invoke-direct {v1, v2}, Ll70;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-static {}, Lby3;->a()Lir2;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-interface {v0, v1}, Lg70;->E(Lg70;)Lg70;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    iput-object v0, p0, Lqk1;->W:Lg70;

    .line 31
    .line 32
    new-instance v0, La93;

    .line 33
    .line 34
    sget-object v1, Lorg/asyncstorage/legacy_storage/StorageDb;->k:Liw1;

    .line 35
    .line 36
    sget-object v2, Lorg/asyncstorage/legacy_storage/StorageDb;->l:Lorg/asyncstorage/legacy_storage/StorageDb;

    .line 37
    .line 38
    if-nez v2, :cond_1

    .line 39
    .line 40
    monitor-enter v1

    .line 41
    :try_start_0
    sget-object v2, Lorg/asyncstorage/legacy_storage/StorageDb;->l:Lorg/asyncstorage/legacy_storage/StorageDb;

    .line 42
    .line 43
    if-nez v2, :cond_0

    .line 44
    .line 45
    invoke-static {p1}, Liw1;->q(Landroid/content/Context;)Lorg/asyncstorage/legacy_storage/StorageDb;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    sput-object p1, Lorg/asyncstorage/legacy_storage/StorageDb;->l:Lorg/asyncstorage/legacy_storage/StorageDb;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    .line 51
    move-object v2, p1

    .line 52
    :cond_0
    monitor-exit v1

    .line 53
    goto :goto_0

    .line 54
    :catchall_0
    move-exception p0

    .line 55
    monitor-exit v1

    .line 56
    throw p0

    .line 57
    :cond_1
    :goto_0
    invoke-direct {v0, v2}, La93;-><init>(Lorg/asyncstorage/legacy_storage/StorageDb;)V

    .line 58
    .line 59
    .line 60
    iput-object v0, p0, Lqk1;->X:La93;

    .line 61
    .line 62
    return-void
.end method


# virtual methods
.method public final f()Lg70;
    .locals 0

    .line 1
    iget-object p0, p0, Lqk1;->W:Lg70;

    .line 2
    .line 3
    return-object p0
.end method
