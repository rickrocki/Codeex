.class public abstract Lzv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(IILjava/lang/String;)Landroid/util/Size;
    .locals 4

    .line 1
    invoke-static {p0, p1}, Landroid/media/CamcorderProfile;->hasProfile(II)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_5

    .line 7
    .line 8
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    const/16 v2, 0x1f

    .line 11
    .line 12
    if-lt v0, v2, :cond_4

    .line 13
    .line 14
    invoke-static {p0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-static {p1, v0}, Lpe0;->o(ILjava/lang/String;)Landroid/media/EncoderProfiles;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-static {v0}, Lpe0;->u(Landroid/media/EncoderProfiles;)Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-nez v2, :cond_4

    .line 37
    .line 38
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    :cond_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 43
    .line 44
    .line 45
    move-result v3

    .line 46
    if-eqz v3, :cond_4

    .line 47
    .line 48
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    invoke-static {v3}, Lpe0;->n(Ljava/lang/Object;)Landroid/media/EncoderProfiles$VideoProfile;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    if-eqz v3, :cond_0

    .line 57
    .line 58
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    if-eqz p1, :cond_3

    .line 67
    .line 68
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    invoke-static {p1}, Lpe0;->n(Ljava/lang/Object;)Landroid/media/EncoderProfiles$VideoProfile;

    .line 73
    .line 74
    .line 75
    move-result-object v0

    .line 76
    if-eqz v0, :cond_2

    .line 77
    .line 78
    invoke-static {v0}, Lpe0;->t(Landroid/media/EncoderProfiles$VideoProfile;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    goto :goto_0

    .line 83
    :cond_2
    move-object v0, v1

    .line 84
    :goto_0
    invoke-static {v0, p2}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-eqz v0, :cond_1

    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_3
    move-object p1, v1

    .line 92
    :goto_1
    invoke-static {p1}, Lpe0;->n(Ljava/lang/Object;)Landroid/media/EncoderProfiles$VideoProfile;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    if-eqz p0, :cond_5

    .line 97
    .line 98
    new-instance p1, Landroid/util/Size;

    .line 99
    .line 100
    invoke-static {p0}, Lpe0;->b(Landroid/media/EncoderProfiles$VideoProfile;)I

    .line 101
    .line 102
    .line 103
    move-result p2

    .line 104
    invoke-static {p0}, Lpe0;->z(Landroid/media/EncoderProfiles$VideoProfile;)I

    .line 105
    .line 106
    .line 107
    move-result p0

    .line 108
    invoke-direct {p1, p2, p0}, Landroid/util/Size;-><init>(II)V

    .line 109
    .line 110
    .line 111
    return-object p1

    .line 112
    :cond_4
    invoke-static {p0, p1}, Landroid/media/CamcorderProfile;->get(II)Landroid/media/CamcorderProfile;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    iget p1, p0, Landroid/media/CamcorderProfile;->videoCodec:I

    .line 117
    .line 118
    invoke-static {p1}, Lfm0;->e(I)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    invoke-virtual {p1, p2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 123
    .line 124
    .line 125
    move-result p1

    .line 126
    if-eqz p1, :cond_5

    .line 127
    .line 128
    new-instance p1, Landroid/util/Size;

    .line 129
    .line 130
    iget p2, p0, Landroid/media/CamcorderProfile;->videoFrameWidth:I

    .line 131
    .line 132
    iget p0, p0, Landroid/media/CamcorderProfile;->videoFrameHeight:I

    .line 133
    .line 134
    invoke-direct {p1, p2, p0}, Landroid/util/Size;-><init>(II)V

    .line 135
    .line 136
    .line 137
    return-object p1

    .line 138
    :cond_5
    return-object v1
.end method

.method public static b(Ljava/io/InputStream;[BI)I
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-ltz p2, :cond_1

    .line 6
    .line 7
    :goto_0
    if-ge v0, p2, :cond_0

    .line 8
    .line 9
    sub-int v1, p2, v0

    .line 10
    .line 11
    invoke-virtual {p0, p1, v0, v1}, Ljava/io/InputStream;->read([BII)I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, -0x1

    .line 16
    if-eq v1, v2, :cond_0

    .line 17
    .line 18
    add-int/2addr v0, v1

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    return v0

    .line 21
    :cond_1
    const-string p0, "len is negative"

    .line 22
    .line 23
    invoke-static {p0}, Lyt2;->f(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    return v0
.end method
