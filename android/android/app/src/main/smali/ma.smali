.class public final Lma;
.super Lgy3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static volatile b:Lma;

.field public static final c:Lla;


# instance fields
.field public final a:Lwc0;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lla;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lla;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lma;->c:Lla;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lwc0;

    .line 5
    .line 6
    invoke-direct {v0}, Lwc0;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lma;->a:Lwc0;

    .line 10
    .line 11
    return-void
.end method

.method public static b()Lma;
    .locals 2

    .line 1
    sget-object v0, Lma;->b:Lma;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lma;->b:Lma;

    .line 6
    .line 7
    return-object v0

    .line 8
    :cond_0
    const-class v0, Lma;

    .line 9
    .line 10
    monitor-enter v0

    .line 11
    :try_start_0
    sget-object v1, Lma;->b:Lma;

    .line 12
    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    new-instance v1, Lma;

    .line 16
    .line 17
    invoke-direct {v1}, Lma;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v1, Lma;->b:Lma;

    .line 21
    .line 22
    :cond_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    sget-object v0, Lma;->b:Lma;

    .line 24
    .line 25
    return-object v0

    .line 26
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 27
    throw v1

    .line 28
    :catchall_0
    move-exception v1

    .line 29
    goto :goto_0
.end method
