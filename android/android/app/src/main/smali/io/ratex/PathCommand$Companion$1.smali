.class final Lio/ratex/PathCommand$Companion$1;
.super Ldk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ldk1;",
        "Lsy0;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/PathCommand$Companion$1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lio/ratex/PathCommand$Companion$1;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/PathCommand$Companion$1;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/PathCommand$Companion$1;->INSTANCE:Lio/ratex/PathCommand$Companion$1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Ldk1;-><init>(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 96
    invoke-virtual {p0}, Lio/ratex/PathCommand$Companion$1;->invoke()Lrj1;

    move-result-object p0

    return-object p0
.end method

.method public final invoke()Lrj1;
    .locals 11
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lrj1;"
        }
    .end annotation

    .line 1
    new-instance v0, Lbj2;

    .line 2
    .line 3
    const-class p0, Lio/ratex/PathCommand;

    .line 4
    .line 5
    invoke-static {p0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    const-class p0, Lio/ratex/PathCommand$Close;

    .line 10
    .line 11
    invoke-static {p0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    const-class v1, Lio/ratex/PathCommand$CubicTo;

    .line 16
    .line 17
    invoke-static {v1}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    const-class v3, Lio/ratex/PathCommand$LineTo;

    .line 22
    .line 23
    invoke-static {v3}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    const-class v4, Lio/ratex/PathCommand$MoveTo;

    .line 28
    .line 29
    invoke-static {v4}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    const-class v5, Lio/ratex/PathCommand$QuadTo;

    .line 34
    .line 35
    invoke-static {v5}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 36
    .line 37
    .line 38
    move-result-object v5

    .line 39
    const/4 v6, 0x5

    .line 40
    move-object v7, v3

    .line 41
    new-array v3, v6, [Llj1;

    .line 42
    .line 43
    const/4 v8, 0x0

    .line 44
    aput-object p0, v3, v8

    .line 45
    .line 46
    const/4 p0, 0x1

    .line 47
    aput-object v1, v3, p0

    .line 48
    .line 49
    const/4 v1, 0x2

    .line 50
    aput-object v7, v3, v1

    .line 51
    .line 52
    const/4 v7, 0x3

    .line 53
    aput-object v4, v3, v7

    .line 54
    .line 55
    const/4 v4, 0x4

    .line 56
    aput-object v5, v3, v4

    .line 57
    .line 58
    new-instance v5, Lfx1;

    .line 59
    .line 60
    sget-object v9, Lio/ratex/PathCommand$Close;->INSTANCE:Lio/ratex/PathCommand$Close;

    .line 61
    .line 62
    new-array v10, v8, [Ljava/lang/annotation/Annotation;

    .line 63
    .line 64
    invoke-direct {v5, v9, v10}, Lfx1;-><init>(Lio/ratex/PathCommand$Close;[Ljava/lang/annotation/Annotation;)V

    .line 65
    .line 66
    .line 67
    new-array v6, v6, [Lrj1;

    .line 68
    .line 69
    aput-object v5, v6, v8

    .line 70
    .line 71
    sget-object v5, Lio/ratex/PathCommand$CubicTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$CubicTo$$serializer;

    .line 72
    .line 73
    aput-object v5, v6, p0

    .line 74
    .line 75
    sget-object p0, Lio/ratex/PathCommand$LineTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$LineTo$$serializer;

    .line 76
    .line 77
    aput-object p0, v6, v1

    .line 78
    .line 79
    sget-object p0, Lio/ratex/PathCommand$MoveTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$MoveTo$$serializer;

    .line 80
    .line 81
    aput-object p0, v6, v7

    .line 82
    .line 83
    sget-object p0, Lio/ratex/PathCommand$QuadTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$QuadTo$$serializer;

    .line 84
    .line 85
    aput-object p0, v6, v4

    .line 86
    .line 87
    new-array v5, v8, [Ljava/lang/annotation/Annotation;

    .line 88
    .line 89
    const-string v1, "io.ratex.PathCommand"

    .line 90
    .line 91
    move-object v4, v6

    .line 92
    invoke-direct/range {v0 .. v5}, Lbj2;-><init>(Ljava/lang/String;Lh10;[Llj1;[Lrj1;[Ljava/lang/annotation/Annotation;)V

    .line 93
    .line 94
    .line 95
    return-object v0
.end method
