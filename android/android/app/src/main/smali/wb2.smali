.class public final synthetic Lwb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz50;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lwb2;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lwb2;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final accept(Ljava/lang/Object;)V
    .locals 5

    .line 1
    iget-byte v0, p0, Lwb2;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lwb2;->b:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lj62;

    .line 9
    .line 10
    check-cast p1, Lnb3;

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Lj62;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    check-cast p0, Lt53;

    .line 17
    .line 18
    check-cast p1, Luf;

    .line 19
    .line 20
    new-instance v0, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    const-string v1, "Surface can be closed: "

    .line 23
    .line 24
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    iget-object p1, p1, Luf;->b:Landroid/view/Surface;

    .line 28
    .line 29
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    const-string v0, "VideoEncoderSession"

    .line 37
    .line 38
    invoke-static {v0, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    const/4 p1, 0x0

    .line 42
    iput-object p1, p0, Lt53;->e:Landroid/view/Surface;

    .line 43
    .line 44
    iget-object p1, p0, Lt53;->k:Lcn;

    .line 45
    .line 46
    iget-object v0, p0, Lt53;->d:Lbm0;

    .line 47
    .line 48
    invoke-virtual {p1, v0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0}, Lt53;->a()V

    .line 52
    .line 53
    .line 54
    return-void

    .line 55
    :pswitch_1
    check-cast p0, Lcn;

    .line 56
    .line 57
    check-cast p1, Luf;

    .line 58
    .line 59
    invoke-virtual {p0, p1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :pswitch_2
    check-cast p0, Lu80;

    .line 64
    .line 65
    check-cast p1, Luf;

    .line 66
    .line 67
    const-string p1, "SurfaceViewImpl"

    .line 68
    .line 69
    const-string v0, "Safe to release surface."

    .line 70
    .line 71
    invoke-static {p1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    if-eqz p0, :cond_0

    .line 75
    .line 76
    invoke-virtual {p0}, Lu80;->b()V

    .line 77
    .line 78
    .line 79
    :cond_0
    return-void

    .line 80
    :pswitch_3
    check-cast p0, Ljava/util/Map;

    .line 81
    .line 82
    check-cast p1, Lvf;

    .line 83
    .line 84
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-eqz v0, :cond_2

    .line 97
    .line 98
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    check-cast v0, Ljava/util/Map$Entry;

    .line 103
    .line 104
    iget v1, p1, Lvf;->b:I

    .line 105
    .line 106
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v2

    .line 110
    check-cast v2, Lze;

    .line 111
    .line 112
    iget v2, v2, Lze;->f:I

    .line 113
    .line 114
    sub-int/2addr v1, v2

    .line 115
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v2

    .line 119
    check-cast v2, Lze;

    .line 120
    .line 121
    iget-boolean v2, v2, Lze;->g:Z

    .line 122
    .line 123
    if-eqz v2, :cond_1

    .line 124
    .line 125
    neg-int v1, v1

    .line 126
    :cond_1
    invoke-static {v1}, Lwy2;->k(I)I

    .line 127
    .line 128
    .line 129
    move-result v1

    .line 130
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    check-cast v0, Lts2;

    .line 135
    .line 136
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 137
    .line 138
    .line 139
    new-instance v2, Lm72;

    .line 140
    .line 141
    const/4 v3, 0x2

    .line 142
    const/4 v4, -0x1

    .line 143
    invoke-direct {v2, v0, v1, v4, v3}, Lm72;-><init>(Ljava/lang/Object;IIB)V

    .line 144
    .line 145
    .line 146
    invoke-static {v2}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 147
    .line 148
    .line 149
    goto :goto_0

    .line 150
    :cond_2
    return-void

    .line 151
    :pswitch_4
    check-cast p0, Ldc2;

    .line 152
    .line 153
    check-cast p1, Landroid/net/Uri;

    .line 154
    .line 155
    iput-object p1, p0, Ldc2;->N:Landroid/net/Uri;

    .line 156
    .line 157
    return-void

    .line 158
    nop

    .line 159
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
