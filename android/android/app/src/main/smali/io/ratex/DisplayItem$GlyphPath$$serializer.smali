.class public final Lio/ratex/DisplayItem$GlyphPath$$serializer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lj01;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem$GlyphPath;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "$serializer"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lj01;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/DisplayItem$GlyphPath$$serializer;

.field private static final synthetic descriptor:Lf32;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$GlyphPath$$serializer;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/DisplayItem$GlyphPath$$serializer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/DisplayItem$GlyphPath$$serializer;->INSTANCE:Lio/ratex/DisplayItem$GlyphPath$$serializer;

    .line 7
    .line 8
    new-instance v1, Lf32;

    .line 9
    .line 10
    const-string v2, "GlyphPath"

    .line 11
    .line 12
    const/4 v3, 0x7

    .line 13
    invoke-direct {v1, v2, v0, v3}, Lf32;-><init>(Ljava/lang/String;Lj01;I)V

    .line 14
    .line 15
    .line 16
    const-string v0, "x"

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
    const-string v0, "y"

    .line 23
    .line 24
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 25
    .line 26
    .line 27
    const-string v0, "scale"

    .line 28
    .line 29
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    const-string v0, "font"

    .line 33
    .line 34
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    const-string v0, "char_code"

    .line 38
    .line 39
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 40
    .line 41
    .line 42
    const-string v0, "commands"

    .line 43
    .line 44
    const/4 v3, 0x1

    .line 45
    invoke-virtual {v1, v0, v3}, Lf32;->k(Ljava/lang/String;Z)V

    .line 46
    .line 47
    .line 48
    const-string v0, "color"

    .line 49
    .line 50
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 51
    .line 52
    .line 53
    sput-object v1, Lio/ratex/DisplayItem$GlyphPath$$serializer;->descriptor:Lf32;

    .line 54
    .line 55
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public childSerializers()[Lrj1;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()[",
            "Lrj1;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lio/ratex/DisplayItem$GlyphPath;->access$get$childSerializers$cp()[Lrj1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x5

    .line 6
    aget-object p0, p0, v0

    .line 7
    .line 8
    const/4 v1, 0x7

    .line 9
    new-array v1, v1, [Lrj1;

    .line 10
    .line 11
    sget-object v2, Leh0;->a:Leh0;

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    aput-object v2, v1, v3

    .line 15
    .line 16
    const/4 v3, 0x1

    .line 17
    aput-object v2, v1, v3

    .line 18
    .line 19
    const/4 v3, 0x2

    .line 20
    aput-object v2, v1, v3

    .line 21
    .line 22
    sget-object v2, Lpq2;->a:Lpq2;

    .line 23
    .line 24
    const/4 v3, 0x3

    .line 25
    aput-object v2, v1, v3

    .line 26
    .line 27
    sget-object v2, Lpf1;->a:Lpf1;

    .line 28
    .line 29
    const/4 v3, 0x4

    .line 30
    aput-object v2, v1, v3

    .line 31
    .line 32
    aput-object p0, v1, v0

    .line 33
    .line 34
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 35
    .line 36
    const/4 v0, 0x6

    .line 37
    aput-object p0, v1, v0

    .line 38
    .line 39
    return-object v1
.end method

.method public deserialize(Leb0;)Lio/ratex/DisplayItem$GlyphPath;
    .locals 21

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p0 .. p0}, Lio/ratex/DisplayItem$GlyphPath$$serializer;->getDescriptor()Lak2;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    move-object/from16 v1, p1

    .line 9
    .line 10
    invoke-interface {v1, v0}, Leb0;->r(Lak2;)Lq40;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-static {}, Lio/ratex/DisplayItem$GlyphPath;->access$get$childSerializers$cp()[Lrj1;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    const/4 v3, 0x1

    .line 19
    const-wide/16 v5, 0x0

    .line 20
    .line 21
    const/4 v7, 0x0

    .line 22
    move-wide v10, v5

    .line 23
    move-wide v12, v10

    .line 24
    move-wide v14, v12

    .line 25
    move-object v5, v7

    .line 26
    move-object/from16 v16, v5

    .line 27
    .line 28
    const/4 v9, 0x0

    .line 29
    const/16 v17, 0x0

    .line 30
    .line 31
    move v6, v3

    .line 32
    :goto_0
    if-eqz v6, :cond_0

    .line 33
    .line 34
    invoke-interface {v1, v0}, Lq40;->e(Lak2;)I

    .line 35
    .line 36
    .line 37
    move-result v8

    .line 38
    packed-switch v8, :pswitch_data_0

    .line 39
    .line 40
    .line 41
    new-instance v0, Lni1;

    .line 42
    .line 43
    invoke-direct {v0, v8}, Lni1;-><init>(I)V

    .line 44
    .line 45
    .line 46
    throw v0

    .line 47
    :pswitch_0
    sget-object v8, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 48
    .line 49
    const/4 v4, 0x6

    .line 50
    invoke-interface {v1, v0, v4, v8, v5}, Lq40;->o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v4

    .line 54
    move-object v5, v4

    .line 55
    check-cast v5, Lio/ratex/RaTeXColor;

    .line 56
    .line 57
    or-int/lit8 v9, v9, 0x40

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :pswitch_1
    const/4 v4, 0x5

    .line 61
    aget-object v8, v2, v4

    .line 62
    .line 63
    invoke-interface {v1, v0, v4, v8, v7}, Lq40;->o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    move-object v7, v4

    .line 68
    check-cast v7, Ljava/util/List;

    .line 69
    .line 70
    or-int/lit8 v9, v9, 0x20

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :pswitch_2
    const/4 v4, 0x4

    .line 74
    invoke-interface {v1, v0, v4}, Lq40;->p(Lak2;I)I

    .line 75
    .line 76
    .line 77
    move-result v17

    .line 78
    or-int/lit8 v9, v9, 0x10

    .line 79
    .line 80
    goto :goto_0

    .line 81
    :pswitch_3
    const/4 v4, 0x3

    .line 82
    invoke-interface {v1, v0, v4}, Lq40;->i(Lak2;I)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v16

    .line 86
    or-int/lit8 v9, v9, 0x8

    .line 87
    .line 88
    goto :goto_0

    .line 89
    :pswitch_4
    const/4 v4, 0x2

    .line 90
    invoke-interface {v1, v0, v4}, Lq40;->x(Lak2;I)D

    .line 91
    .line 92
    .line 93
    move-result-wide v14

    .line 94
    or-int/lit8 v9, v9, 0x4

    .line 95
    .line 96
    goto :goto_0

    .line 97
    :pswitch_5
    invoke-interface {v1, v0, v3}, Lq40;->x(Lak2;I)D

    .line 98
    .line 99
    .line 100
    move-result-wide v12

    .line 101
    or-int/lit8 v9, v9, 0x2

    .line 102
    .line 103
    goto :goto_0

    .line 104
    :pswitch_6
    const/4 v4, 0x0

    .line 105
    invoke-interface {v1, v0, v4}, Lq40;->x(Lak2;I)D

    .line 106
    .line 107
    .line 108
    move-result-wide v10

    .line 109
    or-int/lit8 v9, v9, 0x1

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :pswitch_7
    const/4 v4, 0x0

    .line 113
    move v6, v4

    .line 114
    goto :goto_0

    .line 115
    :cond_0
    invoke-interface {v1, v0}, Lq40;->l(Lak2;)V

    .line 116
    .line 117
    .line 118
    new-instance v8, Lio/ratex/DisplayItem$GlyphPath;

    .line 119
    .line 120
    const/16 v20, 0x0

    .line 121
    .line 122
    move-object/from16 v19, v5

    .line 123
    .line 124
    move-object/from16 v18, v7

    .line 125
    .line 126
    invoke-direct/range {v8 .. v20}, Lio/ratex/DisplayItem$GlyphPath;-><init>(IDDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;Lek2;)V

    .line 127
    .line 128
    .line 129
    return-object v8

    .line 130
    nop

    .line 131
    :pswitch_data_0
    .packed-switch -0x1
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public bridge synthetic deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 131
    invoke-virtual {p0, p1}, Lio/ratex/DisplayItem$GlyphPath$$serializer;->deserialize(Leb0;)Lio/ratex/DisplayItem$GlyphPath;

    move-result-object p0

    return-object p0
.end method

.method public getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lio/ratex/DisplayItem$GlyphPath$$serializer;->descriptor:Lf32;

    .line 2
    .line 3
    return-object p0
.end method

.method public serialize(Lil0;Lio/ratex/DisplayItem$GlyphPath;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lio/ratex/DisplayItem$GlyphPath$$serializer;->getDescriptor()Lak2;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p1}, Lil0;->a()Lr40;

    .line 12
    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    invoke-static {p2, p1, p0}, Lio/ratex/DisplayItem$GlyphPath;->write$Self$ratex_android_release(Lio/ratex/DisplayItem$GlyphPath;Lr40;Lak2;)V

    .line 16
    .line 17
    .line 18
    throw p1
.end method

.method public bridge synthetic serialize(Lil0;Ljava/lang/Object;)V
    .locals 0

    .line 19
    check-cast p2, Lio/ratex/DisplayItem$GlyphPath;

    invoke-virtual {p0, p1, p2}, Lio/ratex/DisplayItem$GlyphPath$$serializer;->serialize(Lil0;Lio/ratex/DisplayItem$GlyphPath;)V

    return-void
.end method

.method public typeParametersSerializers()[Lrj1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()[",
            "Lrj1;"
        }
    .end annotation

    .line 1
    sget-object p0, Ldi3;->a:[Lrj1;

    .line 2
    .line 3
    return-object p0
.end method
