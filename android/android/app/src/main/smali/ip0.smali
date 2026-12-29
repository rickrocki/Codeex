.class public final Lip0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lis;


# instance fields
.field public final b:Lre;

.field public final c:Ls43;

.field public final d:I


# direct methods
.method public constructor <init>(Ljava/lang/String;Ls43;I)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lre;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lre;-><init>(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lip0;->b:Lre;

    .line 10
    .line 11
    iput-object p2, p0, Lip0;->c:Ls43;

    .line 12
    .line 13
    iput p3, p0, Lip0;->d:I

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final a()Lre;
    .locals 0

    .line 1
    iget-object p0, p0, Lip0;->b:Lre;

    .line 2
    .line 3
    return-object p0
.end method

.method public final b(Ljava/util/List;)Ljava/util/List;
    .locals 5

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_2

    .line 15
    .line 16
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Lzs;

    .line 21
    .line 22
    instance-of v2, v1, Ldt;

    .line 23
    .line 24
    const-string v3, "The camera info doesn\'t contain internal implementation."

    .line 25
    .line 26
    invoke-static {v3, v2}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 27
    .line 28
    .line 29
    move-object v2, v1

    .line 30
    check-cast v2, Ldt;

    .line 31
    .line 32
    invoke-interface {v2}, Ldt;->r()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    const-class v3, Landroidx/camera/extensions/internal/compat/quirk/ExtensionDisabledQuirk;

    .line 37
    .line 38
    sget-object v4, Lue0;->a:Lf82;

    .line 39
    .line 40
    invoke-virtual {v4, v3}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    check-cast v3, Landroidx/camera/extensions/internal/compat/quirk/ExtensionDisabledQuirk;

    .line 45
    .line 46
    if-eqz v3, :cond_1

    .line 47
    .line 48
    iget v3, p0, Lip0;->d:I

    .line 49
    .line 50
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    const-string v4, "0"

    .line 54
    .line 55
    invoke-virtual {v2, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-eqz v2, :cond_1

    .line 60
    .line 61
    const/4 v2, 0x1

    .line 62
    if-eq v3, v2, :cond_0

    .line 63
    .line 64
    const/4 v2, 0x4

    .line 65
    if-eq v3, v2, :cond_0

    .line 66
    .line 67
    :cond_1
    iget-object v2, p0, Lip0;->c:Ls43;

    .line 68
    .line 69
    invoke-interface {v2, v1}, Ls43;->a(Lzs;)Z

    .line 70
    .line 71
    .line 72
    move-result v2

    .line 73
    if-eqz v2, :cond_0

    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_2
    return-object v0
.end method
