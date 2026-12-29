.class public abstract Ldev/dshmobile/tailcat/dshmobile/Dshmobile;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method static constructor <clinit>()V
    .locals 0

    .line 1
    invoke-static {}, Lgo/Seq;->touch()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Ldev/dshmobile/tailcat/dshmobile/Dshmobile;->_init()V

    .line 5
    .line 6
    .line 7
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

.method private static native _init()V
.end method

.method public static native diagnose(J)Ljava/lang/String;
.end method

.method public static native newClientKey()Ljava/lang/String;
.end method

.method public static native p2PDiagnose(J)Ljava/lang/String;
.end method

.method public static native p2PKeyPair()Ljava/lang/String;
.end method

.method public static native p2PPath(J)Ljava/lang/String;
.end method

.method public static native p2PPublicKey(Ljava/lang/String;)Ljava/lang/String;
.end method

.method public static native p2PStart(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;J)Ljava/lang/String;
.end method

.method public static native p2PStop(J)J
.end method

.method public static native p2PUpdateCandidates(JLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;
.end method

.method public static native path(J)Ljava/lang/String;
.end method

.method public static native publicKey(Ljava/lang/String;)Ljava/lang/String;
.end method

.method public static native start(Ljava/lang/String;Ljava/lang/String;J)Ljava/lang/String;
.end method

.method public static native stop(J)J
.end method

.method public static touch()V
    .locals 0

    .line 1
    return-void
.end method
