.class public final synthetic Lds2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/io/Serializable;

.field public final synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ljava/io/Serializable;

.field public final synthetic c0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V
    .locals 1

    .line 20
    const/4 v0, 0x1

    iput-byte v0, p0, Lds2;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lds2;->X:Ljava/lang/Object;

    iput-object p2, p0, Lds2;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lds2;->Z:Ljava/io/Serializable;

    iput-object p4, p0, Lds2;->a0:Ljava/lang/Object;

    iput-object p5, p0, Lds2;->b0:Ljava/io/Serializable;

    iput-object p6, p0, Lds2;->c0:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Lis2;Lhs2;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/List;Ljava/util/ArrayList;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lds2;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lds2;->X:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lds2;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p3, p0, Lds2;->Z:Ljava/io/Serializable;

    .line 12
    .line 13
    iput-object p4, p0, Lds2;->b0:Ljava/io/Serializable;

    .line 14
    .line 15
    iput-object p5, p0, Lds2;->c0:Ljava/lang/Object;

    .line 16
    .line 17
    iput-object p6, p0, Lds2;->a0:Ljava/lang/Object;

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 13

    .line 1
    iget-byte v0, p0, Lds2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lds2;->c0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lds2;->b0:Ljava/io/Serializable;

    .line 6
    .line 7
    iget-object v3, p0, Lds2;->a0:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object v4, p0, Lds2;->Z:Ljava/io/Serializable;

    .line 10
    .line 11
    iget-object v5, p0, Lds2;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    iget-object p0, p0, Lds2;->X:Ljava/lang/Object;

    .line 14
    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    move-object v6, p0

    .line 19
    check-cast v6, Lcom/dsh/mobile/UploadJob;

    .line 20
    .line 21
    move-object v7, v5

    .line 22
    check-cast v7, Ljava/lang/String;

    .line 23
    .line 24
    move-object v8, v4

    .line 25
    check-cast v8, Ljava/lang/String;

    .line 26
    .line 27
    move-object v9, v3

    .line 28
    check-cast v9, [B

    .line 29
    .line 30
    move-object v10, v2

    .line 31
    check-cast v10, Ljava/lang/String;

    .line 32
    .line 33
    move-object v11, v1

    .line 34
    check-cast v11, Ljava/lang/String;

    .line 35
    .line 36
    invoke-static/range {v6 .. v11}, Lcom/dsh/mobile/UploadJob;->a(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0

    .line 41
    :pswitch_0
    move-object v0, p0

    .line 42
    check-cast v0, Lis2;

    .line 43
    .line 44
    check-cast v5, Lhs2;

    .line 45
    .line 46
    check-cast v4, Ljava/util/ArrayList;

    .line 47
    .line 48
    check-cast v2, Ljava/util/LinkedHashMap;

    .line 49
    .line 50
    check-cast v1, Ljava/util/List;

    .line 51
    .line 52
    check-cast v3, Ljava/util/ArrayList;

    .line 53
    .line 54
    move-object v12, v4

    .line 55
    move-object v4, v1

    .line 56
    move-object v1, v5

    .line 57
    move-object v5, v3

    .line 58
    move-object v3, v2

    .line 59
    move-object v2, v12

    .line 60
    invoke-virtual/range {v0 .. v5}, Lis2;->a(Lhs2;Ljava/util/ArrayList;Ljava/util/Map;Ljava/util/List;Ljava/util/List;)Z

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    return-object p0

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
