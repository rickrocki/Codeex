.class public abstract Lau;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lwb;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Lfv3;->b(I)Lwb;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    sput-object v0, Lau;->a:Lwb;

    .line 7
    .line 8
    return-void
.end method

.method public static final a(Lut;)Lyt;
    .locals 2

    .line 1
    const-string v0, "CameraPipe"

    .line 2
    .line 3
    :try_start_0
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    new-instance v0, Lnu0;

    .line 7
    .line 8
    const/4 v1, 0x6

    .line 9
    invoke-direct {v0, p0, v1}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    new-instance v1, Lk4;

    .line 13
    .line 14
    iget-object p0, p0, Lut;->b:Lwt;

    .line 15
    .line 16
    invoke-direct {v1, p0}, Lk4;-><init>(Lwt;)V

    .line 17
    .line 18
    .line 19
    new-instance p0, Lh90;

    .line 20
    .line 21
    invoke-direct {p0, v0, v1}, Lh90;-><init>(Lnu0;Lk4;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    .line 24
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 25
    .line 26
    .line 27
    new-instance v0, Lyt;

    .line 28
    .line 29
    invoke-direct {v0, p0}, Lyt;-><init>(Lh90;)V

    .line 30
    .line 31
    .line 32
    return-object v0

    .line 33
    :catchall_0
    move-exception p0

    .line 34
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 35
    .line 36
    .line 37
    throw p0
.end method
