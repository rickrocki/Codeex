.class public final Lb6;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lbz;


# instance fields
.field public final a:Laq2;

.field public final b:Ljs;


# direct methods
.method public constructor <init>(Ljs;Laq2;Lbx2;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lb6;->a:Laq2;

    .line 8
    .line 9
    iput-object p1, p0, Lb6;->b:Ljs;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final a(Lzr;Ljava/util/Map;Lhz;)Laz;
    .locals 6

    .line 1
    sget-object v0, Lgw1;->Z:Lgw1;

    .line 2
    .line 3
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lb6;->a:Laq2;

    .line 7
    .line 8
    iget-object p0, p0, Lb6;->b:Ljs;

    .line 9
    .line 10
    invoke-static {p0, v1, p2}, Lyx3;->b(Ljs;Laq2;Ljava/util/Map;)Ll02;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    iget-object v1, p2, Ll02;->a:Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    const-string v3, "CXCP"

    .line 21
    .line 22
    if-eqz v2, :cond_0

    .line 23
    .line 24
    new-instance p1, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    const-string p2, "Failed to create OutputConfigurations for "

    .line 27
    .line 28
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 39
    .line 40
    .line 41
    invoke-virtual {p3}, Lhz;->a()V

    .line 42
    .line 43
    .line 44
    return-object v0

    .line 45
    :cond_0
    iget-object p0, p0, Ljs;->d:Ljava/util/ArrayList;

    .line 46
    .line 47
    if-nez p0, :cond_1

    .line 48
    .line 49
    invoke-interface {p1, v1, p3}, Lzr;->x(Ljava/util/ArrayList;Lhz;)Z

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    goto :goto_0

    .line 54
    :cond_1
    invoke-static {p0}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Lgf1;

    .line 59
    .line 60
    iget-object p0, p0, Lgf1;->a:Lwv;

    .line 61
    .line 62
    iget-object p0, p0, Lwv;->a:Ljava/util/List;

    .line 63
    .line 64
    invoke-static {p0}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    check-cast p0, Lw02;

    .line 69
    .line 70
    new-instance v2, Lwe1;

    .line 71
    .line 72
    iget-object v4, p0, Lw02;->a:Landroid/util/Size;

    .line 73
    .line 74
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    iget-object v5, p0, Lw02;->a:Landroid/util/Size;

    .line 79
    .line 80
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 81
    .line 82
    .line 83
    move-result v5

    .line 84
    iget p0, p0, Lw02;->b:I

    .line 85
    .line 86
    invoke-direct {v2, v4, v5, p0}, Lwe1;-><init>(III)V

    .line 87
    .line 88
    .line 89
    invoke-interface {p1, v2, v1, p3}, Lzr;->o(Lwe1;Ljava/util/ArrayList;Lhz;)Z

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    :goto_0
    if-nez p0, :cond_2

    .line 94
    .line 95
    new-instance p0, Ljava/lang/StringBuilder;

    .line 96
    .line 97
    const-string p2, "Failed to create capture session from "

    .line 98
    .line 99
    invoke-direct {p0, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    const-string p1, " for "

    .line 106
    .line 107
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {p0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    const-string p1, "!"

    .line 114
    .line 115
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 123
    .line 124
    .line 125
    invoke-virtual {p3}, Lhz;->a()V

    .line 126
    .line 127
    .line 128
    return-object v0

    .line 129
    :cond_2
    new-instance p0, Lzy;

    .line 130
    .line 131
    sget-object p1, Lwk0;->W:Lwk0;

    .line 132
    .line 133
    iget-object p2, p2, Ll02;->d:Ljava/util/LinkedHashMap;

    .line 134
    .line 135
    invoke-direct {p0, p1, p2}, Lzy;-><init>(Ljava/util/Map;Ljava/util/Map;)V

    .line 136
    .line 137
    .line 138
    return-object p0
.end method
