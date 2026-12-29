.class public final Lk41;
.super Llv2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:B

.field public final synthetic f:Ljava/lang/Object;

.field public final synthetic g:I

.field public final synthetic h:I


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/Object;IIB)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lk41;->e:B

    .line 2
    .line 3
    iput-object p2, p0, Lk41;->f:Ljava/lang/Object;

    .line 4
    .line 5
    iput p3, p0, Lk41;->g:I

    .line 6
    .line 7
    iput p4, p0, Lk41;->h:I

    .line 8
    .line 9
    const/4 p2, 0x1

    .line 10
    invoke-direct {p0, p1, p2}, Llv2;-><init>(Ljava/lang/String;Z)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final a()J
    .locals 7

    .line 1
    iget-byte v0, p0, Lk41;->e:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const-wide/16 v3, -0x1

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lk41;->f:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Lh41;

    .line 13
    .line 14
    iget-object v0, v0, Lh41;->X:Lm41;

    .line 15
    .line 16
    iget v1, p0, Lk41;->g:I

    .line 17
    .line 18
    iget p0, p0, Lk41;->h:I

    .line 19
    .line 20
    :try_start_0
    iget-object v5, v0, Lm41;->t0:Lu41;

    .line 21
    .line 22
    const/4 v6, 0x1

    .line 23
    invoke-virtual {v5, v1, p0, v6}, Lu41;->p(IIZ)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :catch_0
    move-exception p0

    .line 28
    invoke-virtual {v0, v2, v2, p0}, Lm41;->d(IILjava/io/IOException;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    return-wide v3

    .line 32
    :pswitch_0
    iget-object v0, p0, Lk41;->f:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast v0, Lm41;

    .line 35
    .line 36
    :try_start_1
    iget v5, p0, Lk41;->g:I

    .line 37
    .line 38
    iget p0, p0, Lk41;->h:I

    .line 39
    .line 40
    if-eqz p0, :cond_0

    .line 41
    .line 42
    iget-object v1, v0, Lm41;->t0:Lu41;

    .line 43
    .line 44
    invoke-virtual {v1, v5, p0}, Lu41;->s(II)V

    .line 45
    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_0
    throw v1
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1

    .line 49
    :catch_1
    move-exception p0

    .line 50
    invoke-virtual {v0, v2, v2, p0}, Lm41;->d(IILjava/io/IOException;)V

    .line 51
    .line 52
    .line 53
    :goto_1
    return-wide v3

    .line 54
    :pswitch_1
    iget-object v0, p0, Lk41;->f:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast v0, Lm41;

    .line 57
    .line 58
    iget-object v0, v0, Lm41;->g0:La24;

    .line 59
    .line 60
    iget v2, p0, Lk41;->h:I

    .line 61
    .line 62
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    if-eqz v2, :cond_1

    .line 66
    .line 67
    iget-object v0, p0, Lk41;->f:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast v0, Lm41;

    .line 70
    .line 71
    monitor-enter v0

    .line 72
    :try_start_2
    iget-object v1, p0, Lk41;->f:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast v1, Lm41;

    .line 75
    .line 76
    iget-object v1, v1, Lm41;->v0:Ljava/util/LinkedHashSet;

    .line 77
    .line 78
    iget p0, p0, Lk41;->g:I

    .line 79
    .line 80
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    invoke-interface {v1, p0}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 85
    .line 86
    .line 87
    monitor-exit v0

    .line 88
    return-wide v3

    .line 89
    :catchall_0
    move-exception p0

    .line 90
    monitor-exit v0

    .line 91
    throw p0

    .line 92
    :cond_1
    throw v1

    .line 93
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
