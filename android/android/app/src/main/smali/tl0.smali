.class public final Ltl0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltz0;
.implements Lit0;
.implements Liu;
.implements Ljq1;
.implements Lke2;
.implements Ljavax/inject/Provider;
.implements Lwv1;
.implements Lid1;
.implements Ltr2;
.implements Lzm;
.implements Lyg2;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 1

    const/16 v0, 0xf

    iput-byte v0, p0, Ltl0;->W:B

    .line 25
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 26
    new-instance v0, Ljava/util/HashMap;

    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    iput-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(B)V
    .locals 0

    .line 39
    iput-byte p1, p0, Ltl0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Landroid/animation/Animator;)V
    .locals 1

    .line 1
    const/16 v0, 0x9

    .line 2
    .line 3
    iput-byte v0, p0, Ltl0;->W:B

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 10
    .line 11
    new-instance v0, Landroid/animation/AnimatorSet;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/animation/AnimatorSet;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Landroid/animation/AnimatorSet;->play(Landroid/animation/Animator;)Landroid/animation/AnimatorSet$Builder;

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Landroidx/fragment/app/x;)V
    .locals 1

    const/16 v0, 0xa

    iput-byte v0, p0, Ltl0;->W:B

    .line 30
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 31
    new-instance p1, Ljava/util/concurrent/CopyOnWriteArrayList;

    invoke-direct {p1}, Ljava/util/concurrent/CopyOnWriteArrayList;-><init>()V

    iput-object p1, p0, Ltl0;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lid1;)V
    .locals 1

    const/16 v0, 0x16

    iput-byte v0, p0, Ltl0;->W:B

    .line 37
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 38
    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 22
    iput-byte p2, p0, Ltl0;->W:B

    const/4 p2, 0x0

    iput-object p2, p0, Ltl0;->Y:Ljava/lang/Object;

    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 23
    iput-byte p3, p0, Ltl0;->W:B

    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    iput-object p2, p0, Ltl0;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V
    .locals 0

    .line 24
    iput-byte p3, p0, Ltl0;->W:B

    iput-object p1, p0, Ltl0;->Y:Ljava/lang/Object;

    iput-object p2, p0, Ltl0;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 1

    const/4 v0, 0x3

    iput-byte v0, p0, Ltl0;->W:B

    .line 35
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 36
    const-string v0, ".lck"

    invoke-virtual {p1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/util/ArrayList;)V
    .locals 1

    const/16 v0, 0x11

    iput-byte v0, p0, Ltl0;->W:B

    .line 32
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 33
    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 34
    invoke-static {p2}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    move-result-object p1

    iput-object p1, p0, Ltl0;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lnq1;Lp32;)V
    .locals 1

    const/16 v0, 0x12

    iput-byte v0, p0, Ltl0;->W:B

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 28
    iput-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 29
    iput-object p2, p0, Ltl0;->Y:Ljava/lang/Object;

    return-void
.end method

.method public static O(Ljava/io/InputStream;)Ltl0;
    .locals 8

    .line 1
    new-instance v0, Ljava/io/DataInputStream;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Ljava/io/DataInputStream;-><init>(Ljava/io/InputStream;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/io/DataInputStream;->readByte()B

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    const/4 v1, 0x1

    .line 11
    if-eq p0, v1, :cond_3

    .line 12
    .line 13
    const/4 v1, 0x2

    .line 14
    if-eq p0, v1, :cond_2

    .line 15
    .line 16
    const/4 v1, 0x3

    .line 17
    if-eq p0, v1, :cond_1

    .line 18
    .line 19
    const/4 v1, 0x4

    .line 20
    if-ne p0, v1, :cond_0

    .line 21
    .line 22
    const-string p0, "x86"

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const-string v0, "Unrecognized arch id: "

    .line 26
    .line 27
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    return-object p0

    .line 36
    :cond_1
    const-string p0, "x86_64"

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_2
    const-string p0, "armeabi-v7a"

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_3
    const-string p0, "arm64-v8a"

    .line 43
    .line 44
    :goto_0
    invoke-virtual {v0}, Ljava/io/DataInputStream;->readShort()S

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    const v2, 0xffff

    .line 49
    .line 50
    .line 51
    and-int/2addr v1, v2

    .line 52
    new-instance v3, Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 55
    .line 56
    .line 57
    const/4 v4, 0x0

    .line 58
    :goto_1
    if-ge v4, v1, :cond_4

    .line 59
    .line 60
    invoke-virtual {v0}, Ljava/io/DataInputStream;->readShort()S

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    and-int/2addr v5, v2

    .line 65
    new-array v5, v5, [B

    .line 66
    .line 67
    invoke-virtual {v0, v5}, Ljava/io/DataInputStream;->readFully([B)V

    .line 68
    .line 69
    .line 70
    new-instance v6, Ljava/lang/String;

    .line 71
    .line 72
    sget-object v7, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 73
    .line 74
    invoke-direct {v6, v5, v7}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    add-int/lit8 v4, v4, 0x1

    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_4
    new-instance v0, Ltl0;

    .line 84
    .line 85
    invoke-direct {v0, p0, v3}, Ltl0;-><init>(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 86
    .line 87
    .line 88
    return-object v0
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Ltl0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance p0, Ljava/lang/StringBuilder;

    .line 7
    .line 8
    const-string v0, "Error in ReadyToReleaseFuture: "

    .line 9
    .line 10
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    const-string p1, "Recorder"

    .line 21
    .line 22
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :pswitch_0
    iget-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v0, Lzl0;

    .line 29
    .line 30
    iget-object v0, v0, Lzl0;->l:Lbm0;

    .line 31
    .line 32
    iget-object v1, v0, Lbm0;->n:Ljava/util/HashSet;

    .line 33
    .line 34
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast p0, Lcl0;

    .line 37
    .line 38
    invoke-virtual {v1, p0}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    instance-of p0, p1, Landroid/media/MediaCodec$CodecException;

    .line 42
    .line 43
    if-eqz p0, :cond_0

    .line 44
    .line 45
    check-cast p1, Landroid/media/MediaCodec$CodecException;

    .line 46
    .line 47
    const/4 p0, 0x1

    .line 48
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    invoke-virtual {v0, v1, p0, p1}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_0
    const/4 p0, 0x0

    .line 57
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-virtual {v0, v1, p0, p1}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 62
    .line 63
    .line 64
    :goto_0
    return-void

    .line 65
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public final B(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->B(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final C(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v1, v0, Landroidx/fragment/app/x;->w:Lhw0;

    .line 6
    .line 7
    iget-object v1, v1, Lhw0;->X:Landroid/content/Context;

    .line 8
    .line 9
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    invoke-virtual {v0, p1, v1}, Ltl0;->C(Landroidx/fragment/app/Fragment;Z)V

    .line 24
    .line 25
    .line 26
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_3

    .line 39
    .line 40
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    if-nez p0, :cond_2

    .line 45
    .line 46
    const/4 p0, 0x0

    .line 47
    if-eqz p2, :cond_1

    .line 48
    .line 49
    throw p0

    .line 50
    :cond_1
    throw p0

    .line 51
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 52
    .line 53
    .line 54
    :cond_3
    return-void
.end method

.method public final D(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->D(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final E(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->E(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final F(Landroidx/fragment/app/Fragment;Landroid/os/Bundle;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, p2, v1}, Ltl0;->F(Landroidx/fragment/app/Fragment;Landroid/os/Bundle;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p3, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final G(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->G(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final H(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->H(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final I(Landroidx/fragment/app/Fragment;Landroid/view/View;Z)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Landroidx/fragment/app/x;

    .line 7
    .line 8
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 20
    .line 21
    const/4 v1, 0x1

    .line 22
    invoke-virtual {v0, p1, p2, v1}, Ltl0;->I(Landroidx/fragment/app/Fragment;Landroid/view/View;Z)V

    .line 23
    .line 24
    .line 25
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 28
    .line 29
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    if-eqz p1, :cond_3

    .line 38
    .line 39
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    if-nez p0, :cond_2

    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    if-eqz p3, :cond_1

    .line 47
    .line 48
    throw p0

    .line 49
    :cond_1
    throw p0

    .line 50
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 51
    .line 52
    .line 53
    :cond_3
    return-void
.end method

.method public final J(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->J(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final K(Ljava/lang/String;)Lcom/google/android/datatransport/cct/CctBackendFactory;
    .locals 13

    .line 1
    const-string v0, "."

    .line 2
    .line 3
    const-string v1, "Could not instantiate "

    .line 4
    .line 5
    iget-object v2, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v2, Ljava/util/Map;

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    const-string v4, "BackendRegistry"

    .line 11
    .line 12
    if-nez v2, :cond_6

    .line 13
    .line 14
    iget-object v2, p0, Ltl0;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v2, Landroid/content/Context;

    .line 17
    .line 18
    :try_start_0
    invoke-virtual {v2}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    if-nez v5, :cond_0

    .line 23
    .line 24
    const-string v2, "Context has no PackageManager."

    .line 25
    .line 26
    invoke-static {v4, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    new-instance v6, Landroid/content/ComponentName;

    .line 31
    .line 32
    const-class v7, Lcom/google/android/datatransport/runtime/backends/TransportBackendDiscovery;

    .line 33
    .line 34
    invoke-direct {v6, v2, v7}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 35
    .line 36
    .line 37
    const/16 v2, 0x80

    .line 38
    .line 39
    invoke-virtual {v5, v6, v2}, Landroid/content/pm/PackageManager;->getServiceInfo(Landroid/content/ComponentName;I)Landroid/content/pm/ServiceInfo;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    if-nez v2, :cond_1

    .line 44
    .line 45
    const-string v2, "TransportBackendDiscovery has no service info."

    .line 46
    .line 47
    invoke-static {v4, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 48
    .line 49
    .line 50
    :goto_0
    move-object v2, v3

    .line 51
    goto :goto_1

    .line 52
    :cond_1
    iget-object v2, v2, Landroid/content/pm/ServiceInfo;->metaData:Landroid/os/Bundle;
    :try_end_0
    .catch Landroid/content/pm/PackageManager$NameNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 53
    .line 54
    goto :goto_1

    .line 55
    :catch_0
    const-string v2, "Application info not found."

    .line 56
    .line 57
    invoke-static {v4, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 58
    .line 59
    .line 60
    goto :goto_0

    .line 61
    :goto_1
    if-nez v2, :cond_2

    .line 62
    .line 63
    const-string v2, "Could not retrieve metadata, returning empty list of transport backends."

    .line 64
    .line 65
    invoke-static {v4, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    sget-object v2, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 69
    .line 70
    goto :goto_3

    .line 71
    :cond_2
    new-instance v5, Ljava/util/HashMap;

    .line 72
    .line 73
    invoke-direct {v5}, Ljava/util/HashMap;-><init>()V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v2}, Landroid/os/BaseBundle;->keySet()Ljava/util/Set;

    .line 77
    .line 78
    .line 79
    move-result-object v6

    .line 80
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 81
    .line 82
    .line 83
    move-result-object v6

    .line 84
    :cond_3
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 85
    .line 86
    .line 87
    move-result v7

    .line 88
    if-eqz v7, :cond_5

    .line 89
    .line 90
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v7

    .line 94
    check-cast v7, Ljava/lang/String;

    .line 95
    .line 96
    invoke-virtual {v2, v7}, Landroid/os/BaseBundle;->get(Ljava/lang/String;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v8

    .line 100
    instance-of v9, v8, Ljava/lang/String;

    .line 101
    .line 102
    if-eqz v9, :cond_3

    .line 103
    .line 104
    const-string v9, "backend:"

    .line 105
    .line 106
    invoke-virtual {v7, v9}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 107
    .line 108
    .line 109
    move-result v9

    .line 110
    if-eqz v9, :cond_3

    .line 111
    .line 112
    check-cast v8, Ljava/lang/String;

    .line 113
    .line 114
    const-string v9, ","

    .line 115
    .line 116
    const/4 v10, -0x1

    .line 117
    invoke-virtual {v8, v9, v10}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v8

    .line 121
    array-length v9, v8

    .line 122
    const/4 v10, 0x0

    .line 123
    :goto_2
    if-ge v10, v9, :cond_3

    .line 124
    .line 125
    aget-object v11, v8, v10

    .line 126
    .line 127
    invoke-virtual {v11}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v11

    .line 131
    invoke-virtual {v11}, Ljava/lang/String;->isEmpty()Z

    .line 132
    .line 133
    .line 134
    move-result v12

    .line 135
    if-nez v12, :cond_4

    .line 136
    .line 137
    const/16 v12, 0x8

    .line 138
    .line 139
    invoke-virtual {v7, v12}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v12

    .line 143
    invoke-virtual {v5, v11, v12}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    :cond_4
    add-int/lit8 v10, v10, 0x1

    .line 147
    .line 148
    goto :goto_2

    .line 149
    :cond_5
    move-object v2, v5

    .line 150
    :goto_3
    iput-object v2, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 151
    .line 152
    :cond_6
    invoke-interface {v2, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    check-cast p0, Ljava/lang/String;

    .line 157
    .line 158
    if-nez p0, :cond_7

    .line 159
    .line 160
    return-object v3

    .line 161
    :cond_7
    :try_start_1
    invoke-static {p0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 162
    .line 163
    .line 164
    move-result-object p1

    .line 165
    const-class v2, Lcom/google/android/datatransport/cct/CctBackendFactory;

    .line 166
    .line 167
    invoke-virtual {p1, v2}, Ljava/lang/Class;->asSubclass(Ljava/lang/Class;)Ljava/lang/Class;

    .line 168
    .line 169
    .line 170
    move-result-object p1

    .line 171
    invoke-virtual {p1, v3}, Ljava/lang/Class;->getDeclaredConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 172
    .line 173
    .line 174
    move-result-object p1

    .line 175
    invoke-virtual {p1, v3}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 176
    .line 177
    .line 178
    move-result-object p1

    .line 179
    check-cast p1, Lcom/google/android/datatransport/cct/CctBackendFactory;
    :try_end_1
    .catch Ljava/lang/ClassNotFoundException; {:try_start_1 .. :try_end_1} :catch_5
    .catch Ljava/lang/IllegalAccessException; {:try_start_1 .. :try_end_1} :catch_4
    .catch Ljava/lang/InstantiationException; {:try_start_1 .. :try_end_1} :catch_3
    .catch Ljava/lang/NoSuchMethodException; {:try_start_1 .. :try_end_1} :catch_2
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_1 .. :try_end_1} :catch_1

    .line 180
    .line 181
    return-object p1

    .line 182
    :catch_1
    move-exception p1

    .line 183
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 184
    .line 185
    .line 186
    move-result-object p0

    .line 187
    invoke-static {v4, p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 188
    .line 189
    .line 190
    goto :goto_4

    .line 191
    :catch_2
    move-exception p1

    .line 192
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object p0

    .line 196
    invoke-static {v4, p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 197
    .line 198
    .line 199
    goto :goto_4

    .line 200
    :catch_3
    move-exception p1

    .line 201
    new-instance v2, Ljava/lang/StringBuilder;

    .line 202
    .line 203
    invoke-direct {v2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 204
    .line 205
    .line 206
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 207
    .line 208
    .line 209
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object p0

    .line 216
    invoke-static {v4, p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 217
    .line 218
    .line 219
    goto :goto_4

    .line 220
    :catch_4
    move-exception p1

    .line 221
    new-instance v2, Ljava/lang/StringBuilder;

    .line 222
    .line 223
    invoke-direct {v2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 227
    .line 228
    .line 229
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 230
    .line 231
    .line 232
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 233
    .line 234
    .line 235
    move-result-object p0

    .line 236
    invoke-static {v4, p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 237
    .line 238
    .line 239
    goto :goto_4

    .line 240
    :catch_5
    move-exception p1

    .line 241
    new-instance v0, Ljava/lang/StringBuilder;

    .line 242
    .line 243
    const-string v1, "Class "

    .line 244
    .line 245
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 249
    .line 250
    .line 251
    const-string p0, " is not found."

    .line 252
    .line 253
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 254
    .line 255
    .line 256
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    invoke-static {v4, p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 261
    .line 262
    .line 263
    :goto_4
    return-object v3
.end method

.method public final L()V
    .locals 4

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    iget-object v1, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/nio/channels/FileChannel;

    .line 8
    .line 9
    if-nez v1, :cond_1

    .line 10
    .line 11
    :try_start_0
    new-instance v1, Ljava/io/File;

    .line 12
    .line 13
    invoke-direct {v1, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v1}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    invoke-virtual {v2}, Ljava/io/File;->mkdirs()Z

    .line 23
    .line 24
    .line 25
    :cond_0
    new-instance v2, Ljava/io/FileOutputStream;

    .line 26
    .line 27
    invoke-direct {v2, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    iput-object v1, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 35
    .line 36
    if-eqz v1, :cond_1

    .line 37
    .line 38
    invoke-virtual {v1}, Ljava/nio/channels/FileChannel;->lock()Ljava/nio/channels/FileLock;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 39
    .line 40
    .line 41
    :cond_1
    return-void

    .line 42
    :catchall_0
    move-exception v1

    .line 43
    iget-object v2, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 44
    .line 45
    check-cast v2, Ljava/nio/channels/FileChannel;

    .line 46
    .line 47
    if-eqz v2, :cond_2

    .line 48
    .line 49
    invoke-virtual {v2}, Ljava/nio/channels/spi/AbstractInterruptibleChannel;->close()V

    .line 50
    .line 51
    .line 52
    :cond_2
    const/4 v2, 0x0

    .line 53
    iput-object v2, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 54
    .line 55
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 56
    .line 57
    const-string v2, "Unable to lock file: \'"

    .line 58
    .line 59
    const-string v3, "\'."

    .line 60
    .line 61
    invoke-static {v2, v0, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-direct {p0, v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 66
    .line 67
    .line 68
    throw p0
.end method

.method public final M(Ljava/lang/Exception;)V
    .locals 4

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lbr0;

    .line 4
    .line 5
    invoke-virtual {p0}, Lbr0;->a()Ll62;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget-object v1, p0, Lbr0;->b:Li62;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    check-cast v0, Lxf1;

    .line 13
    .line 14
    const-string v3, "NetworkFetchProducer"

    .line 15
    .line 16
    invoke-virtual {v0, v1, v3, p1, v2}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Lbr0;->a()Ll62;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const/4 v2, 0x0

    .line 24
    check-cast v0, Lxf1;

    .line 25
    .line 26
    invoke-virtual {v0, v1, v3, v2}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 27
    .line 28
    .line 29
    check-cast v1, Lth;

    .line 30
    .line 31
    const-string v0, "default"

    .line 32
    .line 33
    const-string v2, "network"

    .line 34
    .line 35
    invoke-virtual {v1, v2, v0}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lbr0;->a:Ly50;

    .line 39
    .line 40
    check-cast p0, Ldh;

    .line 41
    .line 42
    invoke-virtual {p0, p1}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final N(Ljava/io/InputStream;I)V
    .locals 9

    .line 1
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Lej;

    .line 7
    .line 8
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lbr0;

    .line 11
    .line 12
    iget-object v1, v0, Lej;->b:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Ll01;

    .line 15
    .line 16
    iget-object v2, v0, Lej;->c:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v2, Ltl0;

    .line 19
    .line 20
    iget-object v2, v2, Ltl0;->X:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v2, Lnq1;

    .line 23
    .line 24
    const/4 v3, 0x0

    .line 25
    if-lez p2, :cond_0

    .line 26
    .line 27
    new-instance v4, Lqq1;

    .line 28
    .line 29
    invoke-direct {v4, v2, p2}, Lqq1;-><init>(Lnq1;I)V

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    new-instance v4, Lqq1;

    .line 34
    .line 35
    iget-object v5, v2, Lnq1;->f0:[I

    .line 36
    .line 37
    aget v5, v5, v3

    .line 38
    .line 39
    invoke-direct {v4, v2, v5}, Lqq1;-><init>(Lnq1;I)V

    .line 40
    .line 41
    .line 42
    :goto_0
    iput v3, p0, Lbr0;->d:I

    .line 43
    .line 44
    const/16 v2, 0x4000

    .line 45
    .line 46
    invoke-virtual {v1, v2}, Lrh;->get(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    check-cast v2, [B

    .line 51
    .line 52
    :cond_1
    :goto_1
    :try_start_0
    invoke-virtual {p1, v2}, Ljava/io/InputStream;->read([B)I

    .line 53
    .line 54
    .line 55
    move-result v5

    .line 56
    if-ltz v5, :cond_3

    .line 57
    .line 58
    if-lez v5, :cond_1

    .line 59
    .line 60
    invoke-virtual {v4, v2, v3, v5}, Lqq1;->write([BII)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, v4, p0}, Lej;->g(Lqq1;Lbr0;)V

    .line 64
    .line 65
    .line 66
    iget v5, v4, Lqq1;->Y:I

    .line 67
    .line 68
    if-lez p2, :cond_2

    .line 69
    .line 70
    int-to-float v5, v5

    .line 71
    int-to-float v6, p2

    .line 72
    div-float/2addr v5, v6

    .line 73
    goto :goto_2

    .line 74
    :cond_2
    neg-int v5, v5

    .line 75
    int-to-double v5, v5

    .line 76
    const-wide v7, 0x40e86a0000000000L    # 50000.0

    .line 77
    .line 78
    .line 79
    .line 80
    .line 81
    div-double/2addr v5, v7

    .line 82
    invoke-static {v5, v6}, Ljava/lang/Math;->exp(D)D

    .line 83
    .line 84
    .line 85
    move-result-wide v5

    .line 86
    double-to-float v5, v5

    .line 87
    const/high16 v6, 0x3f800000    # 1.0f

    .line 88
    .line 89
    sub-float v5, v6, v5

    .line 90
    .line 91
    :goto_2
    iget-object v6, p0, Lbr0;->a:Ly50;

    .line 92
    .line 93
    check-cast v6, Ldh;

    .line 94
    .line 95
    invoke-virtual {v6, v5}, Ldh;->g(F)V

    .line 96
    .line 97
    .line 98
    goto :goto_1

    .line 99
    :cond_3
    iget-object p1, v0, Lej;->d:Ljava/lang/Object;

    .line 100
    .line 101
    check-cast p1, Lnh;

    .line 102
    .line 103
    iget p2, v4, Lqq1;->Y:I

    .line 104
    .line 105
    invoke-virtual {p1, p0, p2}, Lnh;->onFetchCompletion(Lbr0;I)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v0, v4, p0}, Lej;->f(Lqq1;Lbr0;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 109
    .line 110
    .line 111
    invoke-virtual {v1, v2}, Lrh;->c(Ljava/lang/Object;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v4}, Lqq1;->close()V

    .line 115
    .line 116
    .line 117
    invoke-static {}, Lqy0;->c()V

    .line 118
    .line 119
    .line 120
    return-void

    .line 121
    :catchall_0
    move-exception p0

    .line 122
    invoke-virtual {v1, v2}, Lrh;->c(Ljava/lang/Object;)V

    .line 123
    .line 124
    .line 125
    invoke-virtual {v4}, Lqq1;->close()V

    .line 126
    .line 127
    .line 128
    throw p0
.end method

.method public final P()J
    .locals 4

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lb70;

    .line 4
    .line 5
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    const-wide/16 v2, 0x3e8

    .line 10
    .line 11
    div-long/2addr v0, v2

    .line 12
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Lbm0;

    .line 15
    .line 16
    invoke-virtual {p0, v0, v1}, Lbm0;->p(J)J

    .line 17
    .line 18
    .line 19
    move-result-wide v0

    .line 20
    return-wide v0
.end method

.method public final Q()J
    .locals 3

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lb70;

    .line 4
    .line 5
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lew1;

    .line 8
    .line 9
    invoke-virtual {p0}, Lew1;->n()J

    .line 10
    .line 11
    .line 12
    move-result-wide v1

    .line 13
    iget-object p0, v0, Lb70;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lbm0;

    .line 16
    .line 17
    invoke-virtual {p0, v1, v2}, Lbm0;->p(J)J

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    return-wide v0
.end method

.method public final R(Ljava/lang/annotation/Annotation;)V
    .locals 1

    .line 1
    iget-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    new-instance v0, Ljava/util/HashMap;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    :cond_0
    invoke-interface {p1}, Ljava/lang/annotation/Annotation;->annotationType()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {v0, p0, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final a()I
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->a()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lah2;

    .line 4
    .line 5
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lzf;

    .line 8
    .line 9
    move-object v1, p1

    .line 10
    check-cast v1, Landroid/database/sqlite/SQLiteDatabase;

    .line 11
    .line 12
    sget-object p1, Lah2;->a0:Lkm0;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    new-instance p1, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-static {v1, p0}, Lah2;->e(Landroid/database/sqlite/SQLiteDatabase;Lzf;)Ljava/lang/Long;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    if-eqz v2, :cond_0

    .line 27
    .line 28
    const-string v9, "code"

    .line 29
    .line 30
    const-string v10, "inline"

    .line 31
    .line 32
    const-string v3, "_id"

    .line 33
    .line 34
    const-string v4, "transport_name"

    .line 35
    .line 36
    const-string v5, "timestamp_ms"

    .line 37
    .line 38
    const-string v6, "uptime_ms"

    .line 39
    .line 40
    const-string v7, "payload_encoding"

    .line 41
    .line 42
    const-string v8, "payload"

    .line 43
    .line 44
    filled-new-array/range {v3 .. v10}, [Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    invoke-virtual {v2}, Ljava/lang/Long;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    filled-new-array {v2}, [Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v5

    .line 56
    iget-object v2, v0, Lah2;->Z:Lme;

    .line 57
    .line 58
    iget v2, v2, Lme;->b:I

    .line 59
    .line 60
    invoke-static {v2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v9

    .line 64
    const-string v2, "events"

    .line 65
    .line 66
    const-string v4, "context_id = ?"

    .line 67
    .line 68
    const/4 v6, 0x0

    .line 69
    const/4 v7, 0x0

    .line 70
    const/4 v8, 0x0

    .line 71
    invoke-virtual/range {v1 .. v9}, Landroid/database/sqlite/SQLiteDatabase;->query(Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Landroid/database/Cursor;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    new-instance v3, Lag3;

    .line 76
    .line 77
    const/16 v4, 0x1c

    .line 78
    .line 79
    invoke-direct {v3, v0, p1, p0, v4}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 80
    .line 81
    .line 82
    invoke-static {v2, v3}, Lah2;->p(Landroid/database/Cursor;Lyg2;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    :cond_0
    new-instance p0, Ljava/util/HashMap;

    .line 86
    .line 87
    invoke-direct {p0}, Ljava/util/HashMap;-><init>()V

    .line 88
    .line 89
    .line 90
    new-instance v0, Ljava/lang/StringBuilder;

    .line 91
    .line 92
    const-string v2, "event_id IN ("

    .line 93
    .line 94
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 95
    .line 96
    .line 97
    const/4 v2, 0x0

    .line 98
    :goto_0
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 99
    .line 100
    .line 101
    move-result v3

    .line 102
    if-ge v2, v3, :cond_2

    .line 103
    .line 104
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v3

    .line 108
    check-cast v3, Lcf;

    .line 109
    .line 110
    iget-wide v3, v3, Lcf;->a:J

    .line 111
    .line 112
    invoke-virtual {v0, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 116
    .line 117
    .line 118
    move-result v3

    .line 119
    add-int/lit8 v3, v3, -0x1

    .line 120
    .line 121
    if-ge v2, v3, :cond_1

    .line 122
    .line 123
    const/16 v3, 0x2c

    .line 124
    .line 125
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    :cond_1
    add-int/lit8 v2, v2, 0x1

    .line 129
    .line 130
    goto :goto_0

    .line 131
    :cond_2
    const/16 v2, 0x29

    .line 132
    .line 133
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    const-string v2, "name"

    .line 137
    .line 138
    const-string v3, "value"

    .line 139
    .line 140
    const-string v4, "event_id"

    .line 141
    .line 142
    filled-new-array {v4, v2, v3}, [Ljava/lang/String;

    .line 143
    .line 144
    .line 145
    move-result-object v3

    .line 146
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object v4

    .line 150
    const/4 v7, 0x0

    .line 151
    const/4 v8, 0x0

    .line 152
    const-string v2, "event_metadata"

    .line 153
    .line 154
    const/4 v5, 0x0

    .line 155
    const/4 v6, 0x0

    .line 156
    invoke-virtual/range {v1 .. v8}, Landroid/database/sqlite/SQLiteDatabase;->query(Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Landroid/database/Cursor;

    .line 157
    .line 158
    .line 159
    move-result-object v0

    .line 160
    new-instance v1, Lcg2;

    .line 161
    .line 162
    const/16 v2, 0x1a

    .line 163
    .line 164
    invoke-direct {v1, p0, v2}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 165
    .line 166
    .line 167
    invoke-static {v0, v1}, Lah2;->p(Landroid/database/Cursor;Lyg2;)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    invoke-virtual {p1}, Ljava/util/ArrayList;->listIterator()Ljava/util/ListIterator;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    :cond_3
    :goto_1
    invoke-interface {v0}, Ljava/util/ListIterator;->hasNext()Z

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    if-eqz v1, :cond_5

    .line 179
    .line 180
    invoke-interface {v0}, Ljava/util/ListIterator;->next()Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    move-result-object v1

    .line 184
    check-cast v1, Lcf;

    .line 185
    .line 186
    iget-wide v2, v1, Lcf;->a:J

    .line 187
    .line 188
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 189
    .line 190
    .line 191
    move-result-object v4

    .line 192
    invoke-virtual {p0, v4}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 193
    .line 194
    .line 195
    move-result v4

    .line 196
    if-eqz v4, :cond_3

    .line 197
    .line 198
    iget-object v4, v1, Lcf;->c:Lle;

    .line 199
    .line 200
    invoke-virtual {v4}, Lle;->c()Ll8;

    .line 201
    .line 202
    .line 203
    move-result-object v4

    .line 204
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 205
    .line 206
    .line 207
    move-result-object v5

    .line 208
    invoke-virtual {p0, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    move-result-object v5

    .line 212
    check-cast v5, Ljava/util/Set;

    .line 213
    .line 214
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 215
    .line 216
    .line 217
    move-result-object v5

    .line 218
    :goto_2
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 219
    .line 220
    .line 221
    move-result v6

    .line 222
    if-eqz v6, :cond_4

    .line 223
    .line 224
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 225
    .line 226
    .line 227
    move-result-object v6

    .line 228
    check-cast v6, Lzg2;

    .line 229
    .line 230
    iget-object v7, v6, Lzg2;->a:Ljava/lang/String;

    .line 231
    .line 232
    iget-object v6, v6, Lzg2;->b:Ljava/lang/String;

    .line 233
    .line 234
    invoke-virtual {v4, v7, v6}, Ll8;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 235
    .line 236
    .line 237
    goto :goto_2

    .line 238
    :cond_4
    iget-object v1, v1, Lcf;->b:Lzf;

    .line 239
    .line 240
    invoke-virtual {v4}, Ll8;->c()Lle;

    .line 241
    .line 242
    .line 243
    move-result-object v4

    .line 244
    new-instance v5, Lcf;

    .line 245
    .line 246
    invoke-direct {v5, v2, v3, v1, v4}, Lcf;-><init>(JLzf;Lle;)V

    .line 247
    .line 248
    .line 249
    invoke-interface {v0, v5}, Ljava/util/ListIterator;->set(Ljava/lang/Object;)V

    .line 250
    .line 251
    .line 252
    goto :goto_1

    .line 253
    :cond_5
    return-object p1
.end method

.method public final b()I
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->b()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final c(Ljava/lang/Object;)V
    .locals 2

    .line 1
    iget-object p1, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p1, Lno1;

    .line 4
    .line 5
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lv70;

    .line 8
    .line 9
    monitor-enter p1

    .line 10
    :try_start_0
    monitor-enter p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 11
    :try_start_1
    iget v0, p0, Lv70;->c:I

    .line 12
    .line 13
    const/4 v1, 0x1

    .line 14
    if-lez v0, :cond_0

    .line 15
    .line 16
    move v0, v1

    .line 17
    goto :goto_0

    .line 18
    :cond_0
    const/4 v0, 0x0

    .line 19
    :goto_0
    invoke-static {v0}, Llv3;->f(Z)V

    .line 20
    .line 21
    .line 22
    iget v0, p0, Lv70;->c:I

    .line 23
    .line 24
    sub-int/2addr v0, v1

    .line 25
    iput v0, p0, Lv70;->c:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 26
    .line 27
    :try_start_2
    monitor-exit p1

    .line 28
    monitor-enter p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 29
    :try_start_3
    iget-boolean v0, p0, Lv70;->d:Z

    .line 30
    .line 31
    if-nez v0, :cond_1

    .line 32
    .line 33
    iget v0, p0, Lv70;->c:I

    .line 34
    .line 35
    if-nez v0, :cond_1

    .line 36
    .line 37
    iget-object v0, p1, Lno1;->W:Lcc;

    .line 38
    .line 39
    iget-object v1, p0, Lv70;->a:Lqm;

    .line 40
    .line 41
    invoke-virtual {v0, v1, p0}, Lcc;->i(Lqm;Ljava/lang/Object;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 42
    .line 43
    .line 44
    :try_start_4
    monitor-exit p1

    .line 45
    goto :goto_1

    .line 46
    :cond_1
    monitor-exit p1

    .line 47
    :goto_1
    invoke-virtual {p1, p0}, Lno1;->e(Lv70;)Lx10;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    monitor-exit p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 52
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p1}, Lno1;->c()V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p1}, Lno1;->b()V

    .line 59
    .line 60
    .line 61
    return-void

    .line 62
    :goto_2
    :try_start_5
    monitor-exit p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 63
    :try_start_6
    throw p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    goto :goto_2

    .line 66
    :goto_3
    :try_start_7
    monitor-exit p1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 67
    :try_start_8
    throw p0

    .line 68
    :catchall_1
    move-exception p0

    .line 69
    goto :goto_3

    .line 70
    :goto_4
    monitor-exit p1
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 71
    throw p0

    .line 72
    :catchall_2
    move-exception p0

    .line 73
    goto :goto_4
.end method

.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->close()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 3

    .line 1
    iget-byte v0, p0, Ltl0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Lbm0;

    .line 7
    .line 8
    iget-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v0, Ldc2;

    .line 11
    .line 12
    new-instance v1, Ljava/lang/StringBuilder;

    .line 13
    .line 14
    const-string v2, "VideoEncoder can be released: "

    .line 15
    .line 16
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    const-string v2, "Recorder"

    .line 27
    .line 28
    invoke-static {v2, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    iget-object v1, v0, Ldc2;->d0:Ljava/util/concurrent/ScheduledFuture;

    .line 34
    .line 35
    if-eqz v1, :cond_0

    .line 36
    .line 37
    const/4 v2, 0x0

    .line 38
    invoke-interface {v1, v2}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-eqz v1, :cond_0

    .line 43
    .line 44
    iget-object v1, v0, Ldc2;->J:Lbm0;

    .line 45
    .line 46
    if-eqz v1, :cond_0

    .line 47
    .line 48
    if-ne v1, p1, :cond_0

    .line 49
    .line 50
    invoke-static {v1}, Ldc2;->w(Lbm0;)V

    .line 51
    .line 52
    .line 53
    :cond_0
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast p0, Lt53;

    .line 56
    .line 57
    iput-object p0, v0, Ldc2;->i0:Lt53;

    .line 58
    .line 59
    const/4 p0, 0x0

    .line 60
    invoke-virtual {v0, p0}, Ldc2;->H(Landroid/view/Surface;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0}, Ldc2;->M()Z

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    invoke-virtual {v0, p0}, Ldc2;->A(Z)V

    .line 68
    .line 69
    .line 70
    :cond_1
    return-void

    .line 71
    :pswitch_0
    check-cast p1, Ljava/lang/Void;

    .line 72
    .line 73
    iget-object p1, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast p1, Lzl0;

    .line 76
    .line 77
    iget-object p1, p1, Lzl0;->l:Lbm0;

    .line 78
    .line 79
    iget-object p1, p1, Lbm0;->n:Ljava/util/HashSet;

    .line 80
    .line 81
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p0, Lcl0;

    .line 84
    .line 85
    invoke-virtual {p1, p0}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public final e()Lcd1;
    .locals 1

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lid1;

    .line 4
    .line 5
    invoke-interface {v0}, Lid1;->e()Lcd1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p0, v0}, Ltl0;->r(Lcd1;)Lad1;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-byte v0, p0, Ltl0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const-string v2, "call to \'resume\' before \'invoke\' with coroutine"

    .line 5
    .line 6
    const/high16 v3, -0x80000000

    .line 7
    .line 8
    const/4 v4, 0x1

    .line 9
    const/4 v5, 0x0

    .line 10
    sget-object v6, Ln13;->a:Ln13;

    .line 11
    .line 12
    sget-object v7, Lq70;->W:Lq70;

    .line 13
    .line 14
    packed-switch v0, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, La93;

    .line 20
    .line 21
    new-instance v1, Lnn;

    .line 22
    .line 23
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Lon;

    .line 26
    .line 27
    const/4 v2, 0x4

    .line 28
    invoke-direct {v1, p1, p0, v2}, Lnn;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, v1, p2}, La93;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    if-ne p0, v7, :cond_0

    .line 36
    .line 37
    move-object v6, p0

    .line 38
    :cond_0
    return-object v6

    .line 39
    :pswitch_0
    instance-of v0, p2, Lut0;

    .line 40
    .line 41
    if-eqz v0, :cond_1

    .line 42
    .line 43
    move-object v0, p2

    .line 44
    check-cast v0, Lut0;

    .line 45
    .line 46
    iget v8, v0, Lut0;->X:I

    .line 47
    .line 48
    and-int v9, v8, v3

    .line 49
    .line 50
    if-eqz v9, :cond_1

    .line 51
    .line 52
    sub-int/2addr v8, v3

    .line 53
    iput v8, v0, Lut0;->X:I

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_1
    new-instance v0, Lut0;

    .line 57
    .line 58
    invoke-direct {v0, p0, p2}, Lut0;-><init>(Ltl0;Lq60;)V

    .line 59
    .line 60
    .line 61
    :goto_0
    iget-object p2, v0, Lut0;->W:Ljava/lang/Object;

    .line 62
    .line 63
    iget v3, v0, Lut0;->X:I

    .line 64
    .line 65
    if-eqz v3, :cond_3

    .line 66
    .line 67
    if-ne v3, v4, :cond_2

    .line 68
    .line 69
    iget-object p0, v0, Lut0;->Z:Lnn;

    .line 70
    .line 71
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lc; {:try_start_0 .. :try_end_0} :catch_0

    .line 72
    .line 73
    .line 74
    goto :goto_2

    .line 75
    :catch_0
    move-exception p1

    .line 76
    goto :goto_1

    .line 77
    :cond_2
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    goto :goto_3

    .line 81
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 82
    .line 83
    .line 84
    iget-object p2, p0, Ltl0;->X:Ljava/lang/Object;

    .line 85
    .line 86
    check-cast p2, Ltl0;

    .line 87
    .line 88
    new-instance v2, Lnn;

    .line 89
    .line 90
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast p0, Ls2;

    .line 93
    .line 94
    invoke-direct {v2, p0, p1, v1}, Lnn;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 95
    .line 96
    .line 97
    :try_start_1
    iput-object v2, v0, Lut0;->Z:Lnn;

    .line 98
    .line 99
    iput v4, v0, Lut0;->X:I

    .line 100
    .line 101
    invoke-virtual {p2, v2, v0}, Ltl0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object p0
    :try_end_1
    .catch Lc; {:try_start_1 .. :try_end_1} :catch_1

    .line 105
    if-ne p0, v7, :cond_4

    .line 106
    .line 107
    move-object v5, v7

    .line 108
    goto :goto_3

    .line 109
    :catch_1
    move-exception p1

    .line 110
    move-object p0, v2

    .line 111
    :goto_1
    iget-object p2, p1, Lc;->W:Ljt0;

    .line 112
    .line 113
    if-ne p2, p0, :cond_5

    .line 114
    .line 115
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    invoke-static {p0}, Lyh3;->a(Lg70;)V

    .line 120
    .line 121
    .line 122
    :cond_4
    :goto_2
    move-object v5, v6

    .line 123
    :goto_3
    return-object v5

    .line 124
    :cond_5
    throw p1

    .line 125
    :pswitch_1
    new-instance v0, Lmc2;

    .line 126
    .line 127
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 128
    .line 129
    .line 130
    iget-object v1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 131
    .line 132
    check-cast v1, Lit0;

    .line 133
    .line 134
    new-instance v2, Ltt0;

    .line 135
    .line 136
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 137
    .line 138
    check-cast p0, Lkotlin/jvm/functions/Function2;

    .line 139
    .line 140
    invoke-direct {v2, v0, p1, p0}, Ltt0;-><init>(Lmc2;Ljt0;Lkotlin/jvm/functions/Function2;)V

    .line 141
    .line 142
    .line 143
    invoke-interface {v1, v2, p2}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    if-ne p0, v7, :cond_6

    .line 148
    .line 149
    move-object v6, p0

    .line 150
    :cond_6
    return-object v6

    .line 151
    :pswitch_2
    instance-of v0, p2, Lpt0;

    .line 152
    .line 153
    if-eqz v0, :cond_7

    .line 154
    .line 155
    move-object v0, p2

    .line 156
    check-cast v0, Lpt0;

    .line 157
    .line 158
    iget v8, v0, Lpt0;->X:I

    .line 159
    .line 160
    and-int v9, v8, v3

    .line 161
    .line 162
    if-eqz v9, :cond_7

    .line 163
    .line 164
    sub-int/2addr v8, v3

    .line 165
    iput v8, v0, Lpt0;->X:I

    .line 166
    .line 167
    goto :goto_4

    .line 168
    :cond_7
    new-instance v0, Lpt0;

    .line 169
    .line 170
    invoke-direct {v0, p0, p2}, Lpt0;-><init>(Ltl0;Lq60;)V

    .line 171
    .line 172
    .line 173
    :goto_4
    iget-object p2, v0, Lpt0;->W:Ljava/lang/Object;

    .line 174
    .line 175
    iget v3, v0, Lpt0;->X:I

    .line 176
    .line 177
    if-eqz v3, :cond_a

    .line 178
    .line 179
    if-eq v3, v4, :cond_9

    .line 180
    .line 181
    if-ne v3, v1, :cond_8

    .line 182
    .line 183
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 184
    .line 185
    .line 186
    goto :goto_6

    .line 187
    :cond_8
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 188
    .line 189
    .line 190
    goto :goto_7

    .line 191
    :cond_9
    iget-object p1, v0, Lpt0;->a0:Ljt0;

    .line 192
    .line 193
    iget-object p0, v0, Lpt0;->Z:Ltl0;

    .line 194
    .line 195
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    goto :goto_5

    .line 199
    :cond_a
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 200
    .line 201
    .line 202
    iget-object p2, p0, Ltl0;->X:Ljava/lang/Object;

    .line 203
    .line 204
    check-cast p2, Ltl0;

    .line 205
    .line 206
    iput-object p0, v0, Lpt0;->Z:Ltl0;

    .line 207
    .line 208
    iput-object p1, v0, Lpt0;->a0:Ljt0;

    .line 209
    .line 210
    iput v4, v0, Lpt0;->X:I

    .line 211
    .line 212
    invoke-static {p2, p1, v0}, Lc14;->a(Ltl0;Ljt0;Lq60;)Ljava/io/Serializable;

    .line 213
    .line 214
    .line 215
    move-result-object p2

    .line 216
    if-eq p2, v7, :cond_b

    .line 217
    .line 218
    :goto_5
    check-cast p2, Ljava/lang/Throwable;

    .line 219
    .line 220
    if-eqz p2, :cond_c

    .line 221
    .line 222
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 223
    .line 224
    check-cast p0, Lp22;

    .line 225
    .line 226
    iput-object v5, v0, Lpt0;->Z:Ltl0;

    .line 227
    .line 228
    iput-object v5, v0, Lpt0;->a0:Ljt0;

    .line 229
    .line 230
    iput v1, v0, Lpt0;->X:I

    .line 231
    .line 232
    invoke-virtual {p0, p1, p2, v0}, Lp22;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    if-ne v6, v7, :cond_c

    .line 236
    .line 237
    :cond_b
    move-object v5, v7

    .line 238
    goto :goto_7

    .line 239
    :cond_c
    :goto_6
    move-object v5, v6

    .line 240
    :goto_7
    return-object v5

    .line 241
    :pswitch_3
    instance-of v0, p2, Lot0;

    .line 242
    .line 243
    if-eqz v0, :cond_d

    .line 244
    .line 245
    move-object v0, p2

    .line 246
    check-cast v0, Lot0;

    .line 247
    .line 248
    iget v8, v0, Lot0;->X:I

    .line 249
    .line 250
    and-int v9, v8, v3

    .line 251
    .line 252
    if-eqz v9, :cond_d

    .line 253
    .line 254
    sub-int/2addr v8, v3

    .line 255
    iput v8, v0, Lot0;->X:I

    .line 256
    .line 257
    goto :goto_8

    .line 258
    :cond_d
    new-instance v0, Lot0;

    .line 259
    .line 260
    invoke-direct {v0, p0, p2}, Lot0;-><init>(Ltl0;Lq60;)V

    .line 261
    .line 262
    .line 263
    :goto_8
    iget-object p2, v0, Lot0;->W:Ljava/lang/Object;

    .line 264
    .line 265
    iget v3, v0, Lot0;->X:I

    .line 266
    .line 267
    if-eqz v3, :cond_10

    .line 268
    .line 269
    if-eq v3, v4, :cond_f

    .line 270
    .line 271
    if-ne v3, v1, :cond_e

    .line 272
    .line 273
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 274
    .line 275
    .line 276
    goto :goto_a

    .line 277
    :cond_e
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 278
    .line 279
    .line 280
    goto :goto_b

    .line 281
    :cond_f
    iget-object p0, v0, Lot0;->b0:Lch2;

    .line 282
    .line 283
    iget-object p1, v0, Lot0;->a0:Ljt0;

    .line 284
    .line 285
    iget-object v2, v0, Lot0;->Z:Ltl0;

    .line 286
    .line 287
    :try_start_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 288
    .line 289
    .line 290
    goto :goto_9

    .line 291
    :catchall_0
    move-exception p1

    .line 292
    goto :goto_d

    .line 293
    :cond_10
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 294
    .line 295
    .line 296
    new-instance p2, Lch2;

    .line 297
    .line 298
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 299
    .line 300
    .line 301
    move-result-object v2

    .line 302
    invoke-direct {p2, p1, v2}, Lch2;-><init>(Ljt0;Lg70;)V

    .line 303
    .line 304
    .line 305
    :try_start_3
    iget-object v2, p0, Ltl0;->X:Ljava/lang/Object;

    .line 306
    .line 307
    check-cast v2, Lt2;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 308
    .line 309
    :try_start_4
    iput-object p0, v0, Lot0;->Z:Ltl0;

    .line 310
    .line 311
    iput-object p1, v0, Lot0;->a0:Ljt0;

    .line 312
    .line 313
    iput-object p2, v0, Lot0;->b0:Lch2;

    .line 314
    .line 315
    iput v4, v0, Lot0;->X:I

    .line 316
    .line 317
    invoke-virtual {v2, p2, v0}, Lt2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 318
    .line 319
    .line 320
    move-result-object v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 321
    if-eq v2, v7, :cond_11

    .line 322
    .line 323
    move-object v2, p0

    .line 324
    move-object p0, p2

    .line 325
    :goto_9
    invoke-virtual {p0}, Ls60;->releaseIntercepted()V

    .line 326
    .line 327
    .line 328
    iget-object p0, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 329
    .line 330
    check-cast p0, Lit0;

    .line 331
    .line 332
    iput-object v5, v0, Lot0;->Z:Ltl0;

    .line 333
    .line 334
    iput-object v5, v0, Lot0;->a0:Ljt0;

    .line 335
    .line 336
    iput-object v5, v0, Lot0;->b0:Lch2;

    .line 337
    .line 338
    iput v1, v0, Lot0;->X:I

    .line 339
    .line 340
    invoke-interface {p0, p1, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 341
    .line 342
    .line 343
    move-result-object p0

    .line 344
    if-ne p0, v7, :cond_12

    .line 345
    .line 346
    :cond_11
    move-object v5, v7

    .line 347
    goto :goto_b

    .line 348
    :cond_12
    :goto_a
    move-object v5, v6

    .line 349
    :goto_b
    return-object v5

    .line 350
    :catchall_1
    move-exception p1

    .line 351
    :goto_c
    move-object p0, p2

    .line 352
    goto :goto_d

    .line 353
    :catchall_2
    move-exception p0

    .line 354
    move-object p1, p0

    .line 355
    goto :goto_c

    .line 356
    :goto_d
    invoke-virtual {p0}, Ls60;->releaseIntercepted()V

    .line 357
    .line 358
    .line 359
    throw p1

    .line 360
    nop

    .line 361
    :pswitch_data_0
    .packed-switch 0x4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final g()I
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->g()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final get()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, La93;

    .line 4
    .line 5
    iget-object v0, v0, La93;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v0, Landroid/content/Context;

    .line 8
    .line 9
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, La93;

    .line 12
    .line 13
    invoke-virtual {p0}, La93;->get()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    new-instance v1, Lfs1;

    .line 18
    .line 19
    check-cast p0, Lag3;

    .line 20
    .line 21
    invoke-direct {v1, v0, p0}, Lfs1;-><init>(Landroid/content/Context;Lag3;)V

    .line 22
    .line 23
    .line 24
    return-object v1
.end method

.method public final getSurface()Landroid/view/Surface;
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->getSurface()Landroid/view/Surface;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final h(Ljava/util/Set;)V
    .locals 0

    .line 1
    invoke-interface {p1}, Ljava/util/Set;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p1, Lkotlin/jvm/functions/Function1;

    .line 11
    .line 12
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Lcom/margelo/nitro/camera/c;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/c;->getCameraDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final i()V
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->i()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final j(Lqm;)Lx10;
    .locals 1

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lw70;

    .line 4
    .line 5
    check-cast v0, Lno1;

    .line 6
    .line 7
    invoke-virtual {v0, p1}, Lno1;->j(Lqm;)Lx10;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Llq1;

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    invoke-interface {p0, p1}, Llq1;->n(Lqm;)V

    .line 18
    .line 19
    .line 20
    return-object v0

    .line 21
    :cond_0
    invoke-interface {p0, p1}, Llq1;->j(Lqm;)V

    .line 22
    .line 23
    .line 24
    return-object v0
.end method

.method public final l(Lqm;Lx10;)Lx10;
    .locals 1

    .line 1
    iget-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Llq1;

    .line 4
    .line 5
    invoke-interface {v0, p1}, Llq1;->v(Lqm;)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lw70;

    .line 11
    .line 12
    check-cast p0, Lno1;

    .line 13
    .line 14
    invoke-virtual {p0, p1, p2}, Lno1;->l(Lqm;Lx10;)Lx10;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public final m(Lb70;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lw70;

    .line 4
    .line 5
    check-cast p0, Lno1;

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lno1;->m(Lb70;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public final n(Ly32;)I
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lw70;

    .line 4
    .line 5
    check-cast p0, Lno1;

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lno1;->n(Ly32;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public final o(Lhi2;)Lur2;
    .locals 4

    .line 1
    new-instance v0, Lv32;

    .line 2
    .line 3
    iget-object v1, p1, Lhi2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Landroid/content/Context;

    .line 6
    .line 7
    iget-object v2, p0, Ltl0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v2, Ljava/io/File;

    .line 10
    .line 11
    iget-object v3, p1, Lhi2;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v3, Lk4;

    .line 14
    .line 15
    iget v3, v3, Lk4;->W:I

    .line 16
    .line 17
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast p0, Lfw1;

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Lfw1;->o(Lhi2;)Lur2;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-direct {v0, v1, v2, v3, p0}, Lv32;-><init>(Landroid/content/Context;Ljava/io/File;ILur2;)V

    .line 26
    .line 27
    .line 28
    return-object v0
.end method

.method public final onFailure(Lvm;Ljava/io/IOException;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ltb2;

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    invoke-virtual {p0, p2, p1}, Ltb2;->c(Ljava/lang/Exception;Lqe2;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final onResponse(Lvm;Lqe2;)V
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    iget-object v3, v2, Lqe2;->j0:Lp4;

    .line 6
    .line 7
    :try_start_0
    iget-object v0, v1, Ltl0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Ltb2;

    .line 10
    .line 11
    invoke-virtual {v0, v2, v3}, Ltb2;->a(Lqe2;Lp4;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v3}, Lp4;->d()Lmb2;

    .line 15
    .line 16
    .line 17
    move-result-object v0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1

    .line 18
    iget-object v3, v2, Lqe2;->c0:Lh31;

    .line 19
    .line 20
    invoke-virtual {v3}, Lh31;->size()I

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    const/4 v5, 0x0

    .line 25
    move v7, v5

    .line 26
    move v9, v7

    .line 27
    move v11, v9

    .line 28
    move v13, v11

    .line 29
    move v14, v13

    .line 30
    const/4 v10, 0x0

    .line 31
    const/4 v12, 0x0

    .line 32
    :goto_0
    if-ge v7, v4, :cond_12

    .line 33
    .line 34
    invoke-virtual {v3, v7}, Lh31;->c(I)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v8

    .line 38
    const-string v15, "Sec-WebSocket-Extensions"

    .line 39
    .line 40
    invoke-static {v8, v15}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 41
    .line 42
    .line 43
    move-result v8

    .line 44
    if-eqz v8, :cond_11

    .line 45
    .line 46
    invoke-virtual {v3, v7}, Lh31;->f(I)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v8

    .line 50
    move v15, v5

    .line 51
    :goto_1
    invoke-virtual {v8}, Ljava/lang/String;->length()I

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    if-ge v15, v6, :cond_11

    .line 56
    .line 57
    const/16 v6, 0x2c

    .line 58
    .line 59
    move-object/from16 v16, v3

    .line 60
    .line 61
    const/4 v3, 0x4

    .line 62
    invoke-static {v8, v6, v15, v5, v3}, Lh43;->g(Ljava/lang/String;CIII)I

    .line 63
    .line 64
    .line 65
    move-result v3

    .line 66
    const/16 v6, 0x3b

    .line 67
    .line 68
    invoke-static {v8, v6, v15, v3}, Lh43;->f(Ljava/lang/String;CII)I

    .line 69
    .line 70
    .line 71
    move-result v5

    .line 72
    invoke-static {v15, v5, v8}, Lh43;->m(IILjava/lang/String;)I

    .line 73
    .line 74
    .line 75
    move-result v15

    .line 76
    invoke-static {v15, v5, v8}, Lh43;->n(IILjava/lang/String;)I

    .line 77
    .line 78
    .line 79
    move-result v6

    .line 80
    invoke-virtual {v8, v15, v6}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v6

    .line 84
    const/4 v15, 0x1

    .line 85
    add-int/2addr v5, v15

    .line 86
    const-string v15, "permessage-deflate"

    .line 87
    .line 88
    invoke-virtual {v6, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 89
    .line 90
    .line 91
    move-result v6

    .line 92
    if-eqz v6, :cond_10

    .line 93
    .line 94
    if-eqz v9, :cond_0

    .line 95
    .line 96
    const/4 v14, 0x1

    .line 97
    :cond_0
    :goto_2
    if-ge v5, v3, :cond_f

    .line 98
    .line 99
    const/16 v6, 0x3b

    .line 100
    .line 101
    invoke-static {v8, v6, v5, v3}, Lh43;->f(Ljava/lang/String;CII)I

    .line 102
    .line 103
    .line 104
    move-result v9

    .line 105
    const/16 v15, 0x3d

    .line 106
    .line 107
    invoke-static {v8, v15, v5, v9}, Lh43;->f(Ljava/lang/String;CII)I

    .line 108
    .line 109
    .line 110
    move-result v15

    .line 111
    invoke-static {v5, v15, v8}, Lh43;->m(IILjava/lang/String;)I

    .line 112
    .line 113
    .line 114
    move-result v5

    .line 115
    invoke-static {v5, v15, v8}, Lh43;->n(IILjava/lang/String;)I

    .line 116
    .line 117
    .line 118
    move-result v6

    .line 119
    invoke-virtual {v8, v5, v6}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object v5

    .line 123
    if-ge v15, v9, :cond_1

    .line 124
    .line 125
    add-int/lit8 v15, v15, 0x1

    .line 126
    .line 127
    invoke-static {v15, v9, v8}, Lh43;->m(IILjava/lang/String;)I

    .line 128
    .line 129
    .line 130
    move-result v6

    .line 131
    invoke-static {v6, v9, v8}, Lh43;->n(IILjava/lang/String;)I

    .line 132
    .line 133
    .line 134
    move-result v15

    .line 135
    invoke-virtual {v8, v6, v15}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v6

    .line 139
    const-string v15, "\""

    .line 140
    .line 141
    invoke-static {v6, v15, v15}, Lrq2;->G(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v6

    .line 145
    goto :goto_3

    .line 146
    :cond_1
    const/4 v6, 0x0

    .line 147
    :goto_3
    add-int/lit8 v9, v9, 0x1

    .line 148
    .line 149
    const-string v15, "client_max_window_bits"

    .line 150
    .line 151
    invoke-virtual {v5, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 152
    .line 153
    .line 154
    move-result v15

    .line 155
    if-eqz v15, :cond_5

    .line 156
    .line 157
    if-eqz v10, :cond_2

    .line 158
    .line 159
    const/4 v14, 0x1

    .line 160
    :cond_2
    if-eqz v6, :cond_3

    .line 161
    .line 162
    invoke-static {v6}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 163
    .line 164
    .line 165
    move-result-object v5

    .line 166
    goto :goto_4

    .line 167
    :cond_3
    const/4 v5, 0x0

    .line 168
    :goto_4
    move-object v10, v5

    .line 169
    if-nez v5, :cond_e

    .line 170
    .line 171
    :cond_4
    :goto_5
    const/4 v14, 0x1

    .line 172
    goto :goto_7

    .line 173
    :cond_5
    const-string v15, "client_no_context_takeover"

    .line 174
    .line 175
    invoke-virtual {v5, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 176
    .line 177
    .line 178
    move-result v15

    .line 179
    if-eqz v15, :cond_8

    .line 180
    .line 181
    if-eqz v11, :cond_6

    .line 182
    .line 183
    const/4 v14, 0x1

    .line 184
    :cond_6
    if-eqz v6, :cond_7

    .line 185
    .line 186
    const/4 v14, 0x1

    .line 187
    :cond_7
    const/4 v11, 0x1

    .line 188
    goto :goto_7

    .line 189
    :cond_8
    const-string v15, "server_max_window_bits"

    .line 190
    .line 191
    invoke-virtual {v5, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 192
    .line 193
    .line 194
    move-result v15

    .line 195
    if-eqz v15, :cond_b

    .line 196
    .line 197
    if-eqz v12, :cond_9

    .line 198
    .line 199
    const/4 v14, 0x1

    .line 200
    :cond_9
    if-eqz v6, :cond_a

    .line 201
    .line 202
    invoke-static {v6}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 203
    .line 204
    .line 205
    move-result-object v5

    .line 206
    goto :goto_6

    .line 207
    :cond_a
    const/4 v5, 0x0

    .line 208
    :goto_6
    move-object v12, v5

    .line 209
    if-nez v5, :cond_e

    .line 210
    .line 211
    goto :goto_5

    .line 212
    :cond_b
    const-string v15, "server_no_context_takeover"

    .line 213
    .line 214
    invoke-virtual {v5, v15}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 215
    .line 216
    .line 217
    move-result v5

    .line 218
    if-eqz v5, :cond_4

    .line 219
    .line 220
    if-eqz v13, :cond_c

    .line 221
    .line 222
    const/4 v14, 0x1

    .line 223
    :cond_c
    if-eqz v6, :cond_d

    .line 224
    .line 225
    const/4 v14, 0x1

    .line 226
    :cond_d
    const/4 v13, 0x1

    .line 227
    :cond_e
    :goto_7
    move v5, v9

    .line 228
    goto/16 :goto_2

    .line 229
    .line 230
    :cond_f
    const/4 v9, 0x1

    .line 231
    :goto_8
    move v15, v5

    .line 232
    goto :goto_9

    .line 233
    :cond_10
    const/4 v14, 0x1

    .line 234
    goto :goto_8

    .line 235
    :goto_9
    move-object/from16 v3, v16

    .line 236
    .line 237
    const/4 v5, 0x0

    .line 238
    goto/16 :goto_1

    .line 239
    .line 240
    :cond_11
    move-object/from16 v16, v3

    .line 241
    .line 242
    add-int/lit8 v7, v7, 0x1

    .line 243
    .line 244
    move-object/from16 v3, v16

    .line 245
    .line 246
    const/4 v5, 0x0

    .line 247
    goto/16 :goto_0

    .line 248
    .line 249
    :cond_12
    new-instance v8, Le93;

    .line 250
    .line 251
    invoke-direct/range {v8 .. v14}, Le93;-><init>(ZLjava/lang/Integer;ZLjava/lang/Integer;ZZ)V

    .line 252
    .line 253
    .line 254
    iget-object v3, v1, Ltl0;->X:Ljava/lang/Object;

    .line 255
    .line 256
    check-cast v3, Ltb2;

    .line 257
    .line 258
    iput-object v8, v3, Ltb2;->u:Le93;

    .line 259
    .line 260
    if-nez v14, :cond_13

    .line 261
    .line 262
    if-nez v10, :cond_13

    .line 263
    .line 264
    if-eqz v12, :cond_14

    .line 265
    .line 266
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 267
    .line 268
    .line 269
    move-result v3

    .line 270
    const/16 v4, 0x8

    .line 271
    .line 272
    if-gt v4, v3, :cond_13

    .line 273
    .line 274
    const/16 v4, 0xf

    .line 275
    .line 276
    if-ge v4, v3, :cond_14

    .line 277
    .line 278
    :cond_13
    iget-object v3, v1, Ltl0;->X:Ljava/lang/Object;

    .line 279
    .line 280
    check-cast v3, Ltb2;

    .line 281
    .line 282
    monitor-enter v3

    .line 283
    :try_start_1
    iget-object v4, v1, Ltl0;->X:Ljava/lang/Object;

    .line 284
    .line 285
    check-cast v4, Ltb2;

    .line 286
    .line 287
    iget-object v4, v4, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 288
    .line 289
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->clear()V

    .line 290
    .line 291
    .line 292
    iget-object v4, v1, Ltl0;->X:Ljava/lang/Object;

    .line 293
    .line 294
    check-cast v4, Ltb2;

    .line 295
    .line 296
    const-string v5, "unexpected Sec-WebSocket-Extensions in response header"

    .line 297
    .line 298
    const/16 v6, 0x3f2

    .line 299
    .line 300
    invoke-virtual {v4, v6, v5}, Ltb2;->b(ILjava/lang/String;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 301
    .line 302
    .line 303
    monitor-exit v3

    .line 304
    goto :goto_a

    .line 305
    :catchall_0
    move-exception v0

    .line 306
    monitor-exit v3

    .line 307
    throw v0

    .line 308
    :cond_14
    :goto_a
    :try_start_2
    new-instance v3, Ljava/lang/StringBuilder;

    .line 309
    .line 310
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 311
    .line 312
    .line 313
    sget-object v4, Lh43;->g:Ljava/lang/String;

    .line 314
    .line 315
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 316
    .line 317
    .line 318
    const-string v4, " WebSocket "

    .line 319
    .line 320
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 321
    .line 322
    .line 323
    iget-object v4, v1, Ltl0;->Y:Ljava/lang/Object;

    .line 324
    .line 325
    check-cast v4, Lgd2;

    .line 326
    .line 327
    iget-object v4, v4, Lgd2;->b:Ly41;

    .line 328
    .line 329
    invoke-virtual {v4}, Ly41;->f()Ljava/lang/String;

    .line 330
    .line 331
    .line 332
    move-result-object v4

    .line 333
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 334
    .line 335
    .line 336
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 337
    .line 338
    .line 339
    move-result-object v3

    .line 340
    iget-object v4, v1, Ltl0;->X:Ljava/lang/Object;

    .line 341
    .line 342
    check-cast v4, Ltb2;

    .line 343
    .line 344
    invoke-virtual {v4, v3, v0}, Ltb2;->d(Ljava/lang/String;Lmb2;)V

    .line 345
    .line 346
    .line 347
    iget-object v0, v1, Ltl0;->X:Ljava/lang/Object;

    .line 348
    .line 349
    check-cast v0, Ltb2;

    .line 350
    .line 351
    iget-object v3, v0, Ltb2;->r:Lf93;

    .line 352
    .line 353
    invoke-virtual {v3, v0, v2}, Lf93;->onOpen(Ld93;Lqe2;)V

    .line 354
    .line 355
    .line 356
    iget-object v0, v1, Ltl0;->X:Ljava/lang/Object;

    .line 357
    .line 358
    check-cast v0, Ltb2;

    .line 359
    .line 360
    invoke-virtual {v0}, Ltb2;->e()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 361
    .line 362
    .line 363
    return-void

    .line 364
    :catch_0
    move-exception v0

    .line 365
    iget-object v1, v1, Ltl0;->X:Ljava/lang/Object;

    .line 366
    .line 367
    check-cast v1, Ltb2;

    .line 368
    .line 369
    const/4 v2, 0x0

    .line 370
    invoke-virtual {v1, v0, v2}, Ltb2;->c(Ljava/lang/Exception;Lqe2;)V

    .line 371
    .line 372
    .line 373
    return-void

    .line 374
    :catch_1
    move-exception v0

    .line 375
    if-eqz v3, :cond_15

    .line 376
    .line 377
    const/4 v7, 0x1

    .line 378
    const/4 v8, 0x0

    .line 379
    const-wide/16 v4, -0x1

    .line 380
    .line 381
    const/4 v6, 0x1

    .line 382
    invoke-virtual/range {v3 .. v8}, Lp4;->a(JZZLjava/io/IOException;)Ljava/io/IOException;

    .line 383
    .line 384
    .line 385
    :cond_15
    iget-object v1, v1, Ltl0;->X:Ljava/lang/Object;

    .line 386
    .line 387
    check-cast v1, Ltb2;

    .line 388
    .line 389
    invoke-virtual {v1, v0, v2}, Ltb2;->c(Ljava/lang/Exception;Lqe2;)V

    .line 390
    .line 391
    .line 392
    invoke-static {v2}, Lh43;->c(Ljava/io/Closeable;)V

    .line 393
    .line 394
    .line 395
    return-void
.end method

.method public final p(Ljava/util/Set;)V
    .locals 0

    .line 1
    invoke-interface {p1}, Ljava/util/Set;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object p1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p1, Lkotlin/jvm/functions/Function1;

    .line 11
    .line 12
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Lcom/margelo/nitro/camera/c;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/c;->getCameraDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final q()Lcr0;
    .locals 3

    .line 1
    new-instance v0, Lcr0;

    .line 2
    .line 3
    iget-object v1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Ljava/lang/String;

    .line 6
    .line 7
    iget-object v2, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v2, Ljava/util/HashMap;

    .line 10
    .line 11
    if-nez v2, :cond_0

    .line 12
    .line 13
    sget-object p0, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    new-instance v2, Ljava/util/HashMap;

    .line 17
    .line 18
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Ljava/util/HashMap;

    .line 21
    .line 22
    invoke-direct {v2, p0}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 23
    .line 24
    .line 25
    invoke-static {v2}, Ljava/util/Collections;->unmodifiableMap(Ljava/util/Map;)Ljava/util/Map;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :goto_0
    invoke-direct {v0, v1, p0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 30
    .line 31
    .line 32
    return-object v0
.end method

.method public final r(Lcd1;)Lad1;
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object v0

    .line 5
    :cond_0
    iget-object v1, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lf62;

    .line 8
    .line 9
    if-nez v1, :cond_1

    .line 10
    .line 11
    sget-object v1, Lmu2;->b:Lmu2;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_1
    new-instance v1, Landroid/util/Pair;

    .line 15
    .line 16
    iget-object v2, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v2, Lf62;

    .line 19
    .line 20
    iget-object v3, v2, Lf62;->i:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v2, v2, Lf62;->j:Ljava/util/ArrayList;

    .line 23
    .line 24
    const/4 v4, 0x0

    .line 25
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-direct {v1, v3, v2}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    sget-object v2, Lmu2;->b:Lmu2;

    .line 33
    .line 34
    new-instance v2, Landroid/util/ArrayMap;

    .line 35
    .line 36
    invoke-direct {v2}, Landroid/util/ArrayMap;-><init>()V

    .line 37
    .line 38
    .line 39
    iget-object v3, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v3, Ljava/lang/String;

    .line 42
    .line 43
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 44
    .line 45
    invoke-virtual {v2, v3, v1}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    new-instance v1, Lmu2;

    .line 49
    .line 50
    invoke-direct {v1, v2}, Lmu2;-><init>(Landroid/util/ArrayMap;)V

    .line 51
    .line 52
    .line 53
    :goto_0
    iput-object v0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 54
    .line 55
    new-instance p0, Lad1;

    .line 56
    .line 57
    new-instance v2, Landroid/util/Size;

    .line 58
    .line 59
    invoke-interface {p1}, Lcd1;->b()I

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    invoke-interface {p1}, Lcd1;->a()I

    .line 64
    .line 65
    .line 66
    move-result v4

    .line 67
    invoke-direct {v2, v3, v4}, Landroid/util/Size;-><init>(II)V

    .line 68
    .line 69
    .line 70
    new-instance v3, Lzq;

    .line 71
    .line 72
    new-instance v4, Lg83;

    .line 73
    .line 74
    invoke-interface {p1}, Lcd1;->a0()Lnc1;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-interface {v5}, Lnc1;->h()J

    .line 79
    .line 80
    .line 81
    move-result-wide v5

    .line 82
    invoke-direct {v4, v0, v1, v5, v6}, Lg83;-><init>(Lyq;Lmu2;J)V

    .line 83
    .line 84
    .line 85
    invoke-direct {v3, v4}, Lzq;-><init>(Lyq;)V

    .line 86
    .line 87
    .line 88
    invoke-direct {p0, p1, v2, v3}, Lad1;-><init>(Lcd1;Landroid/util/Size;Lnc1;)V

    .line 89
    .line 90
    .line 91
    return-object p0
.end method

.method public final s(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->s(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final t(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v1, v0, Landroidx/fragment/app/x;->w:Lhw0;

    .line 6
    .line 7
    iget-object v1, v1, Lhw0;->X:Landroid/content/Context;

    .line 8
    .line 9
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    invoke-virtual {v0, p1, v1}, Ltl0;->t(Landroidx/fragment/app/Fragment;Z)V

    .line 24
    .line 25
    .line 26
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_3

    .line 39
    .line 40
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    if-nez p0, :cond_2

    .line 45
    .line 46
    const/4 p0, 0x0

    .line 47
    if-eqz p2, :cond_1

    .line 48
    .line 49
    throw p0

    .line 50
    :cond_1
    throw p0

    .line 51
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 52
    .line 53
    .line 54
    :cond_3
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Ltl0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v1, "OutputFileOptions{mFile="

    .line 14
    .line 15
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v1, Ljava/io/File;

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v1, ", mContentResolver=null, mSaveCollection=null, mContentValues=null, mOutputStream=null, mMetadata="

    .line 26
    .line 27
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p0, Lub1;

    .line 33
    .line 34
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string p0, "}"

    .line 38
    .line 39
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0

    .line 47
    :pswitch_data_0
    .packed-switch 0xc
        :pswitch_0
    .end packed-switch
.end method

.method public final u(Lhd1;Ljava/util/concurrent/Executor;)V
    .locals 3

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lid1;

    .line 4
    .line 5
    new-instance v1, Lql;

    .line 6
    .line 7
    const/16 v2, 0x8

    .line 8
    .line 9
    invoke-direct {v1, p0, p1, v2}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    invoke-interface {v0, v1, p2}, Lid1;->u(Lhd1;Ljava/util/concurrent/Executor;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final v(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->v(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final w(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->w(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final x()I
    .locals 0

    .line 1
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lid1;

    .line 4
    .line 5
    invoke-interface {p0}, Lid1;->x()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final y(Landroidx/fragment/app/Fragment;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroidx/fragment/app/x;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/x;->y:Landroidx/fragment/app/Fragment;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getParentFragmentManager()Landroidx/fragment/app/x;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v0, v0, Landroidx/fragment/app/x;->o:Ltl0;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {v0, p1, v1}, Ltl0;->y(Landroidx/fragment/app/Fragment;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    const/4 p0, 0x0

    .line 43
    if-eqz p2, :cond_1

    .line 44
    .line 45
    throw p0

    .line 46
    :cond_1
    throw p0

    .line 47
    :cond_2
    invoke-static {}, Lkk;->a()V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method

.method public final z()Lcd1;
    .locals 1

    .line 1
    iget-object v0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lid1;

    .line 4
    .line 5
    invoke-interface {v0}, Lid1;->z()Lcd1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p0, v0}, Ltl0;->r(Lcd1;)Lad1;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method
