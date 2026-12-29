.class public final Lio/ratex/DisplayItem$Path$$serializer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lj01;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem$Path;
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
.field public static final INSTANCE:Lio/ratex/DisplayItem$Path$$serializer;

.field private static final synthetic descriptor:Lf32;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$Path$$serializer;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/DisplayItem$Path$$serializer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/DisplayItem$Path$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Path$$serializer;

    .line 7
    .line 8
    new-instance v1, Lf32;

    .line 9
    .line 10
    const-string v2, "Path"

    .line 11
    .line 12
    const/4 v3, 0x5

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
    const-string v0, "commands"

    .line 28
    .line 29
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    const-string v0, "fill"

    .line 33
    .line 34
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    const-string v0, "color"

    .line 38
    .line 39
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 40
    .line 41
    .line 42
    sput-object v1, Lio/ratex/DisplayItem$Path$$serializer;->descriptor:Lf32;

    .line 43
    .line 44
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
    invoke-static {}, Lio/ratex/DisplayItem$Path;->access$get$childSerializers$cp()[Lrj1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x2

    .line 6
    aget-object p0, p0, v0

    .line 7
    .line 8
    const/4 v1, 0x5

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
    aput-object p0, v1, v0

    .line 20
    .line 21
    sget-object p0, Lyj;->a:Lyj;

    .line 22
    .line 23
    const/4 v0, 0x3

    .line 24
    aput-object p0, v1, v0

    .line 25
    .line 26
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 27
    .line 28
    const/4 v0, 0x4

    .line 29
    aput-object p0, v1, v0

    .line 30
    .line 31
    return-object v1
.end method

.method public deserialize(Leb0;)Lio/ratex/DisplayItem$Path;
    .locals 18

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p0 .. p0}, Lio/ratex/DisplayItem$Path$$serializer;->getDescriptor()Lak2;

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
    invoke-static {}, Lio/ratex/DisplayItem$Path;->access$get$childSerializers$cp()[Lrj1;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    const/4 v3, 0x1

    .line 19
    const/4 v4, 0x0

    .line 20
    const-wide/16 v5, 0x0

    .line 21
    .line 22
    const/4 v7, 0x0

    .line 23
    move v9, v4

    .line 24
    move v15, v9

    .line 25
    move-wide v10, v5

    .line 26
    move-wide v12, v10

    .line 27
    move-object v14, v7

    .line 28
    move v5, v3

    .line 29
    :goto_0
    if-eqz v5, :cond_6

    .line 30
    .line 31
    invoke-interface {v1, v0}, Lq40;->e(Lak2;)I

    .line 32
    .line 33
    .line 34
    move-result v6

    .line 35
    const/4 v8, -0x1

    .line 36
    if-eq v6, v8, :cond_5

    .line 37
    .line 38
    if-eqz v6, :cond_4

    .line 39
    .line 40
    if-eq v6, v3, :cond_3

    .line 41
    .line 42
    const/4 v8, 0x2

    .line 43
    if-eq v6, v8, :cond_2

    .line 44
    .line 45
    const/4 v8, 0x3

    .line 46
    if-eq v6, v8, :cond_1

    .line 47
    .line 48
    const/4 v8, 0x4

    .line 49
    if-ne v6, v8, :cond_0

    .line 50
    .line 51
    sget-object v6, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 52
    .line 53
    invoke-interface {v1, v0, v8, v6, v7}, Lq40;->o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v6

    .line 57
    move-object v7, v6

    .line 58
    check-cast v7, Lio/ratex/RaTeXColor;

    .line 59
    .line 60
    or-int/lit8 v9, v9, 0x10

    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_0
    new-instance v0, Lni1;

    .line 64
    .line 65
    invoke-direct {v0, v6}, Lni1;-><init>(I)V

    .line 66
    .line 67
    .line 68
    throw v0

    .line 69
    :cond_1
    invoke-interface {v1, v0, v8}, Lq40;->v(Lak2;I)Z

    .line 70
    .line 71
    .line 72
    move-result v15

    .line 73
    or-int/lit8 v9, v9, 0x8

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_2
    aget-object v6, v2, v8

    .line 77
    .line 78
    invoke-interface {v1, v0, v8, v6, v14}, Lq40;->o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v6

    .line 82
    move-object v14, v6

    .line 83
    check-cast v14, Ljava/util/List;

    .line 84
    .line 85
    or-int/lit8 v9, v9, 0x4

    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_3
    invoke-interface {v1, v0, v3}, Lq40;->x(Lak2;I)D

    .line 89
    .line 90
    .line 91
    move-result-wide v12

    .line 92
    or-int/lit8 v9, v9, 0x2

    .line 93
    .line 94
    goto :goto_0

    .line 95
    :cond_4
    invoke-interface {v1, v0, v4}, Lq40;->x(Lak2;I)D

    .line 96
    .line 97
    .line 98
    move-result-wide v10

    .line 99
    or-int/lit8 v9, v9, 0x1

    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_5
    move v5, v4

    .line 103
    goto :goto_0

    .line 104
    :cond_6
    invoke-interface {v1, v0}, Lq40;->l(Lak2;)V

    .line 105
    .line 106
    .line 107
    new-instance v8, Lio/ratex/DisplayItem$Path;

    .line 108
    .line 109
    const/16 v17, 0x0

    .line 110
    .line 111
    move-object/from16 v16, v7

    .line 112
    .line 113
    invoke-direct/range {v8 .. v17}, Lio/ratex/DisplayItem$Path;-><init>(IDDLjava/util/List;ZLio/ratex/RaTeXColor;Lek2;)V

    .line 114
    .line 115
    .line 116
    return-object v8
.end method

.method public bridge synthetic deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 117
    invoke-virtual {p0, p1}, Lio/ratex/DisplayItem$Path$$serializer;->deserialize(Leb0;)Lio/ratex/DisplayItem$Path;

    move-result-object p0

    return-object p0
.end method

.method public getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lio/ratex/DisplayItem$Path$$serializer;->descriptor:Lf32;

    .line 2
    .line 3
    return-object p0
.end method

.method public serialize(Lil0;Lio/ratex/DisplayItem$Path;)V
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
    invoke-virtual {p0}, Lio/ratex/DisplayItem$Path$$serializer;->getDescriptor()Lak2;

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
    invoke-static {p2, p1, p0}, Lio/ratex/DisplayItem$Path;->write$Self$ratex_android_release(Lio/ratex/DisplayItem$Path;Lr40;Lak2;)V

    .line 16
    .line 17
    .line 18
    throw p1
.end method

.method public bridge synthetic serialize(Lil0;Ljava/lang/Object;)V
    .locals 0

    .line 19
    check-cast p2, Lio/ratex/DisplayItem$Path;

    invoke-virtual {p0, p1, p2}, Lio/ratex/DisplayItem$Path$$serializer;->serialize(Lil0;Lio/ratex/DisplayItem$Path;)V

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
