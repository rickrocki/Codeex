.class public abstract Lr21;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lxt2;

.field public static final b:Lxt2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lz3;

    .line 2
    .line 3
    const/16 v1, 0xf

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 6
    .line 7
    .line 8
    new-instance v1, Lxt2;

    .line 9
    .line 10
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 11
    .line 12
    .line 13
    sput-object v1, Lr21;->a:Lxt2;

    .line 14
    .line 15
    new-instance v0, Lz3;

    .line 16
    .line 17
    const/16 v1, 0x10

    .line 18
    .line 19
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 20
    .line 21
    .line 22
    new-instance v1, Lxt2;

    .line 23
    .line 24
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 25
    .line 26
    .line 27
    sput-object v1, Lr21;->b:Lxt2;

    .line 28
    .line 29
    return-void
.end method

.method public static a(Lks2;Lks2;)Ljava/util/ArrayList;
    .locals 5

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Ljs2;

    .line 7
    .line 8
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 9
    .line 10
    .line 11
    sget-object v2, Lns2;->e:Ljq2;

    .line 12
    .line 13
    sget-object v2, Lns2;->e:Ljq2;

    .line 14
    .line 15
    sget-object v3, Lms2;->W:Lms2;

    .line 16
    .line 17
    invoke-static {v3, p0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    invoke-virtual {v1, v4}, Ljs2;->a(Lns2;)V

    .line 22
    .line 23
    .line 24
    sget-object v4, Lms2;->Y:Lms2;

    .line 25
    .line 26
    invoke-static {v4, p1, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    invoke-virtual {v1, v4}, Ljs2;->a(Lns2;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    new-instance v1, Ljs2;

    .line 37
    .line 38
    invoke-direct {v1}, Ljs2;-><init>()V

    .line 39
    .line 40
    .line 41
    invoke-static {v3, p0, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-virtual {v1, p0}, Ljs2;->a(Lns2;)V

    .line 46
    .line 47
    .line 48
    sget-object p0, Lms2;->Z:Lms2;

    .line 49
    .line 50
    invoke-static {p0, p1, v2}, La24;->b(Lms2;Lks2;Ljq2;)Lns2;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {v1, p0}, Ljs2;->a(Lns2;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    return-object v0
.end method
