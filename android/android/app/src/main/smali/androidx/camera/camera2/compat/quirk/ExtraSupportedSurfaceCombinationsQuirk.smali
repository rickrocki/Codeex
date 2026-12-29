.class public final Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lb82;


# static fields
.field public static final a:Ljs2;

.field public static final b:Ljs2;

.field public static final c:Ljava/util/Set;

.field public static final d:Ljava/util/Set;


# direct methods
.method static constructor <clinit>()V
    .locals 16

    .line 1
    new-instance v0, Ljs2;

    .line 2
    .line 3
    invoke-direct {v0}, Ljs2;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v1, Lns2;->e:Ljq2;

    .line 7
    .line 8
    sget-object v1, Lks2;->Y:Lks2;

    .line 9
    .line 10
    sget-object v2, Lns2;->e:Ljq2;

    .line 11
    .line 12
    sget-object v3, Lms2;->X:Lms2;

    .line 13
    .line 14
    invoke-static {v3, v1, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    invoke-virtual {v0, v4}, Ljs2;->a(Lns2;)V

    .line 19
    .line 20
    .line 21
    sget-object v4, Lks2;->b0:Lks2;

    .line 22
    .line 23
    sget-object v5, Lms2;->W:Lms2;

    .line 24
    .line 25
    invoke-static {v5, v4, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 26
    .line 27
    .line 28
    move-result-object v6

    .line 29
    invoke-virtual {v0, v6}, Ljs2;->a(Lns2;)V

    .line 30
    .line 31
    .line 32
    sget-object v6, Lks2;->i0:Lks2;

    .line 33
    .line 34
    invoke-static {v3, v6, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 35
    .line 36
    .line 37
    move-result-object v7

    .line 38
    invoke-virtual {v0, v7}, Ljs2;->a(Lns2;)V

    .line 39
    .line 40
    .line 41
    sput-object v0, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->a:Ljs2;

    .line 42
    .line 43
    new-instance v0, Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 46
    .line 47
    .line 48
    invoke-static {v3, v1, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 49
    .line 50
    .line 51
    move-result-object v7

    .line 52
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    invoke-static {v3, v4, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 56
    .line 57
    .line 58
    move-result-object v7

    .line 59
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    invoke-static {v3, v6, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 63
    .line 64
    .line 65
    move-result-object v7

    .line 66
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    new-instance v0, Ljs2;

    .line 70
    .line 71
    invoke-direct {v0}, Ljs2;-><init>()V

    .line 72
    .line 73
    .line 74
    invoke-static {v5, v4, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    invoke-virtual {v0, v4}, Ljs2;->a(Lns2;)V

    .line 79
    .line 80
    .line 81
    invoke-static {v5, v1, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    invoke-virtual {v0, v1}, Ljs2;->a(Lns2;)V

    .line 86
    .line 87
    .line 88
    invoke-static {v3, v6, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 89
    .line 90
    .line 91
    move-result-object v1

    .line 92
    invoke-virtual {v0, v1}, Ljs2;->a(Lns2;)V

    .line 93
    .line 94
    .line 95
    sput-object v0, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->b:Ljs2;

    .line 96
    .line 97
    const-string v10, "PIXEL 9 PRO XL"

    .line 98
    .line 99
    const-string v11, "PIXEL 9 PRO FOLD"

    .line 100
    .line 101
    const-string v2, "PIXEL 6"

    .line 102
    .line 103
    const-string v3, "PIXEL 6 PRO"

    .line 104
    .line 105
    const-string v4, "PIXEL 7"

    .line 106
    .line 107
    const-string v5, "PIXEL 7 PRO"

    .line 108
    .line 109
    const-string v6, "PIXEL 8"

    .line 110
    .line 111
    const-string v7, "PIXEL 8 PRO"

    .line 112
    .line 113
    const-string v8, "PIXEL 9"

    .line 114
    .line 115
    const-string v9, "PIXEL 9 PRO"

    .line 116
    .line 117
    filled-new-array/range {v2 .. v11}, [Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v0

    .line 121
    invoke-static {v0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 122
    .line 123
    .line 124
    move-result-object v0

    .line 125
    sput-object v0, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->c:Ljava/util/Set;

    .line 126
    .line 127
    const-string v14, "SC-51F"

    .line 128
    .line 129
    const-string v15, "SC-52F"

    .line 130
    .line 131
    const-string v1, "SM-S921"

    .line 132
    .line 133
    const-string v2, "SC-51E"

    .line 134
    .line 135
    const-string v3, "SCG25"

    .line 136
    .line 137
    const-string v4, "SM-S926"

    .line 138
    .line 139
    const-string v5, "SM-S928"

    .line 140
    .line 141
    const-string v6, "SC-52E"

    .line 142
    .line 143
    const-string v7, "SCG26"

    .line 144
    .line 145
    const-string v8, "SM-S931"

    .line 146
    .line 147
    const-string v9, "SM-S936"

    .line 148
    .line 149
    const-string v10, "SM-S937"

    .line 150
    .line 151
    const-string v11, "SM-S938"

    .line 152
    .line 153
    const-string v12, "SCG31"

    .line 154
    .line 155
    const-string v13, "SCG32"

    .line 156
    .line 157
    filled-new-array/range {v1 .. v15}, [Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v0

    .line 161
    invoke-static {v0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 162
    .line 163
    .line 164
    move-result-object v0

    .line 165
    sput-object v0, Landroidx/camera/camera2/compat/quirk/ExtraSupportedSurfaceCombinationsQuirk;->d:Ljava/util/Set;

    .line 166
    .line 167
    return-void
.end method
