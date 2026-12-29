.class public final Ltf0;
.super Luv0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Z

.field public final synthetic X:Luf0;


# direct methods
.method public constructor <init>(Luf0;Ltb;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ltf0;->X:Luf0;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Luv0;-><init>(Lsn2;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 2

    .line 1
    invoke-super {p0}, Luv0;->close()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Ltf0;->W:Z

    .line 5
    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    iput-boolean v0, p0, Ltf0;->W:Z

    .line 10
    .line 11
    iget-object v0, p0, Ltf0;->X:Luf0;

    .line 12
    .line 13
    iget-object v0, v0, Luf0;->j:Lxf0;

    .line 14
    .line 15
    monitor-enter v0

    .line 16
    :try_start_0
    iget-object p0, p0, Ltf0;->X:Luf0;

    .line 17
    .line 18
    iget v1, p0, Luf0;->g:I

    .line 19
    .line 20
    add-int/lit8 v1, v1, -0x1

    .line 21
    .line 22
    iput v1, p0, Luf0;->g:I

    .line 23
    .line 24
    if-nez v1, :cond_0

    .line 25
    .line 26
    iget-boolean v1, p0, Luf0;->e:Z

    .line 27
    .line 28
    if-eqz v1, :cond_0

    .line 29
    .line 30
    iget-object v1, p0, Luf0;->j:Lxf0;

    .line 31
    .line 32
    invoke-virtual {v1, p0}, Lxf0;->D(Luf0;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    .line 35
    :cond_0
    monitor-exit v0

    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0

    .line 40
    :cond_1
    return-void
.end method
